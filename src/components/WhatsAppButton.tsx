import { siWhatsapp } from "simple-icons";
import { whatsappLink } from "@/lib/site";

/** The WhatsApp logo, sized by the caller. */
export function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

/** Floating "chat on WhatsApp" button, bottom-right on every page. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      className="wa-float group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] print:hidden sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon size={28} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width,margin] duration-300 group-hover:mr-1 group-hover:max-w-40 group-focus-visible:mr-1 group-focus-visible:max-w-40">
        Chat with us
      </span>
      <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
