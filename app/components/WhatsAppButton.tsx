import { WhatsAppIcon } from "./Icons";
import { WHATSAPP_URL } from "../site";

/** Floating WhatsApp chat button with a green glow, fixed to the bottom-right corner on every screen. */
export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="wa-glow fixed z-40 isolate inline-flex size-[clamp(3.5rem,3rem+1.2vw,4.5rem)] items-center justify-center rounded-full border-[3px] border-[#128C7E] bg-[#25D366] text-white transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] [@media(hover:hover)]:hover:scale-110"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <WhatsAppIcon className="size-[50%]" />
    </a>
  );
}
