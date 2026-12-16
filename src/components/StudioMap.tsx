import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation, RefreshCw } from 'lucide-react';
import { BRAND } from '../data/studioData';

const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const PRIMARY_QUERY =
  'K71 Detailing Studio, Ropar Bypass, near Shagun Dhaba, Rupnagar, Punjab 140001, India';
const FALLBACK_QUERIES = [
  'Shagun Dhaba, Ropar Bypass, Rupnagar, Punjab 140001, India',
  'Ropar Bypass, Rupnagar, Punjab 140001, India',
];

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI: string;
}

function isQuotaError(err: unknown): boolean {
  if (!err) return false;
  const text =
    typeof err === 'object' && 'message' in err
      ? String((err as { message?: unknown }).message)
      : String(err);
  const status =
    typeof err === 'object' && 'status' in err
      ? String((err as { status?: unknown }).status)
      : '';
  const code =
    typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const combined = `${text} ${status} ${code}`.toUpperCase();
  return (
    combined.includes('429') ||
    combined.includes('RESOURCE_EXHAUSTED') ||
    combined.includes('OVER_QUERY_LIMIT') ||
    combined.includes('QUOTA')
  );
}

// Shared in-flight promise across StrictMode remounts so we never double-bill the lookup
let sharedPlaceLookup: { key: string; promise: Promise<ResolvedPlace | null> } | null = null;

function EmbedFallbackMap({ apiKey }: { apiKey: string }) {
  const params = new URLSearchParams({
    key: apiKey,
    q: BRAND.fullAddress,
    zoom: '15',
    maptype: 'roadmap',
    language: 'en',
    region: 'IN',
    solution_id: ATTRIBUTION_ID,
  });

  return (
    <iframe
      title="K71 Detailing Studio Location Map"
      src={`https://www.google.com/maps/embed/v1/place?${params.toString()}`}
      className="h-full min-h-[380px] w-full border-0"
      loading="lazy"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

function DirectionsFallbackCard({
  reason,
  onRetry,
}: {
  reason: string;
  onRetry?: () => void;
}) {
  return (
    <div className="surface-brushed-metal flex h-full min-h-[380px] w-full flex-col items-center justify-center p-8 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#00D6E8]/45 bg-[#08090B]">
        <MapPin className="h-5 w-5 text-[#00D6E8]" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <p className="mt-5 font-display text-xl tracking-[0.08em] uppercase text-[#F5F5F3]">
        {BRAND.name}
      </p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#C7C9CC]">
        {BRAND.addressLine1} {BRAND.addressLine2}
      </p>
      <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#9BA0A6]">{reason}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={BRAND.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#00D6E8] px-5 text-xs font-semibold tracking-[0.14em] uppercase text-[#08090B] transition-colors hover:bg-[#F5F5F3]"
        >
          <Navigation className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          <span>Open in Google Maps</span>
        </a>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-11 items-center gap-2 rounded-sm border border-[#C7C9CC]/28 px-4 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F5F3] transition-colors hover:border-[#00D6E8] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>
    </div>
  );
}

function InteractiveStudioMap({
  apiKey,
  quotaExceeded,
}: {
  apiKey: string;
  quotaExceeded: boolean;
}) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [lookupState, setLookupState] = useState<'loading' | 'ready' | 'embed' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');

  const lastFetchedKeyRef = useRef<string | null>(null);

  const runLookup = useCallback(
    async (force = false) => {
      if (!placesLib || quotaExceeded) return;
      const key = PRIMARY_QUERY;
      if (!force && lastFetchedKeyRef.current === key) return;
      lastFetchedKeyRef.current = key;

      setLookupState('loading');

      const performSearch = async (): Promise<ResolvedPlace | null> => {
        const queries = [PRIMARY_QUERY, ...FALLBACK_QUERIES];
        for (const textQuery of queries) {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            region: 'IN',
            language: 'en',
            maxResultCount: 1,
          });
          const match = response?.places?.[0];
          if (match?.location) {
            return {
              lat: match.location.lat(),
              lng: match.location.lng(),
              displayName: BRAND.shortName,
              formattedAddress: `${BRAND.addressLine1} ${BRAND.addressLine2}`,
              googleMapsURI: match.googleMapsURI || BRAND.mapsDirectionsUrl,
            };
          }
        }
        return null;
      };

      try {
        if (force || !sharedPlaceLookup || sharedPlaceLookup.key !== key) {
          sharedPlaceLookup = { key, promise: performSearch() };
        }
        const found = await sharedPlaceLookup.promise;
        if (found) {
          setResolved(found);
          setLookupState('ready');
        } else {
          setLookupState('embed');
        }
      } catch (err: unknown) {
        sharedPlaceLookup = null;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setLookupState('error');
          return;
        }
        // Fall back to Maps Embed API (no Places SKU needed)
        setLookupState('embed');
      }
    },
    [placesLib, quotaExceeded]
  );

  useEffect(() => {
    if (placesLib && !quotaExceeded) {
      void runLookup(false);
    }
  }, [placesLib, quotaExceeded, runLookup]);

  if (quotaExceeded || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <DirectionsFallbackCard reason="The interactive map is temporarily unavailable. Use the button below for turn-by-turn directions to our studio." />
    );
  }

  if (apiStatus === APILoadingStatus.FAILED) {
    return <EmbedFallbackMap apiKey={apiKey} />;
  }

  if (lookupState === 'embed') {
    return <EmbedFallbackMap apiKey={apiKey} />;
  }

  if (lookupState === 'error') {
    return (
      <DirectionsFallbackCard
        reason="Unable to load the interactive studio map right now. You can open Google Maps directly for directions."
        onRetry={() => void runLookup(true)}
      />
    );
  }

  if (lookupState === 'loading' || !resolved) {
    return (
      <div className="surface-brushed-metal flex h-full min-h-[380px] w-full flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="h-7 w-7 animate-spin rounded-full border border-[#C7C9CC]/25 border-t-[#00D6E8]" />
        <p className="text-xs tracking-[0.2em] uppercase text-[#9BA0A6]">
          Loading Studio Map…
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[380px] w-full">
      {/* Compact Dark / Satellite switcher */}
      <div className="absolute left-3.5 top-3.5 z-10 flex items-center rounded-sm border border-[#C7C9CC]/24 bg-[#08090B]/90 p-0.5 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setMapType('roadmap')}
          className={`h-8 rounded-sm px-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
            mapType === 'roadmap'
              ? 'bg-[#25282B] text-[#00D6E8]'
              : 'text-[#C7C9CC] hover:text-[#F5F5F3]'
          }`}
        >
          Dark Map
        </button>
        <button
          type="button"
          onClick={() => setMapType('hybrid')}
          className={`h-8 rounded-sm px-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
            mapType === 'hybrid'
              ? 'bg-[#25282B] text-[#00D6E8]'
              : 'text-[#C7C9CC] hover:text-[#F5F5F3]'
          }`}
        >
          Satellite
        </button>
      </div>

      <div className="k71-map-frame h-full w-full">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          colorScheme="DARK"
          mapTypeId={mapType}
          defaultCenter={{ lat: resolved.lat, lng: resolved.lng }}
          defaultZoom={15}
          gestureHandling="cooperative"
          disableDefaultUI={false}
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          zoomControl={true}
          internalUsageAttributionIds={[ATTRIBUTION_ID]}
          className="h-full w-full"
        >
          <AdvancedMarker
            ref={markerRef}
            position={{ lat: resolved.lat, lng: resolved.lng }}
            title={BRAND.shortName}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 rounded-sm border border-[#00D6E8] bg-[#08090B] px-2.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.8)]">
                <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#00D6E8]">
                  K
                </span>
                <span className="font-display text-xs font-semibold text-[#F5F5F3]">71</span>
                <span className="h-3 w-px bg-[#C7C9CC]/25" aria-hidden="true" />
                <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#EF1726]">
                  Studio
                </span>
              </div>
              <div className="h-2.5 w-2.5 -translate-y-1.5 rotate-45 border-b border-r border-[#00D6E8] bg-[#08090B]" />
            </div>
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              onCloseClick={() => setInfoOpen(false)}
              headerContent={
                <span className="font-display text-sm tracking-[0.1em] uppercase text-[#F5F5F3]">
                  {resolved.displayName}
                </span>
              }
            >
              <div className="max-w-[230px] pt-1 font-sans">
                <p className="text-xs leading-relaxed text-[#C7C9CC]">
                  {resolved.formattedAddress}
                </p>
                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#00D6E8] hover:text-[#F5F5F3]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
}

export function StudioMap({ quotaExceeded }: { quotaExceeded: boolean }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '360px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="h-[420px] w-full overflow-hidden rounded-sm border border-[#C7C9CC]/20 bg-[#08090B] sm:h-[480px] lg:h-full lg:min-h-[540px]"
    >
      {!apiKey ? (
        <DirectionsFallbackCard reason="Open Google Maps to navigate directly to K71 Detailing Studio on Ropar Bypass." />
      ) : shouldMount ? (
        <APIProvider apiKey={apiKey} language="en" region="IN" libraries={['places', 'marker']}>
          <InteractiveStudioMap apiKey={apiKey} quotaExceeded={quotaExceeded} />
        </APIProvider>
      ) : (
        <div className="surface-brushed-metal flex h-full w-full items-center justify-center">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9BA0A6]">
            Preparing Studio Map…
          </p>
        </div>
      )}
    </div>
  );
}
