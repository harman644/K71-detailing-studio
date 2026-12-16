import { buildGeneralWhatsAppUrl } from '../data/studioData';
import { WhatsAppIcon } from './BrandIcons';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with K71 Detailing Studio on WhatsApp"
      className="fixed bottom-4 right-4 z-20 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-sm border border-[#00D6E8]/60 bg-[#08090B]/92 text-[#F5F5F3] shadow-[0_12px_32px_rgba(0,0,0,0.7)] backdrop-blur-md transition-colors duration-200 hover:bg-[#00D6E8] hover:text-[#08090B] sm:bottom-6 sm:right-6 md:w-auto md:px-4"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden text-[11px] font-semibold tracking-[0.16em] uppercase md:inline whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
