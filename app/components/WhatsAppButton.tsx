import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "../site";

const btn =
  "inline-flex size-[clamp(3.5rem,3rem+1.2vw,4.5rem)] items-center justify-center rounded-full border-[3px] " +
  "transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "[@media(hover:hover)]:hover:scale-110";

/** Floating Call + WhatsApp buttons, stacked in the bottom-right corner on every screen. */
export default function WhatsAppButton() {
  return (
    <div
      className="fixed z-40 flex flex-col items-center gap-4"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <a
        href={`tel:${PHONE_TEL}`}
        aria-label={`Call us at ${PHONE_DISPLAY}`}
        title={`Call ${PHONE_DISPLAY}`}
        className={`${btn} border-gold-dark bg-gradient-to-br from-gold-light to-gold text-cocoa shadow-[0_10px_25px_-8px_rgb(0_0_0/0.45)] focus-visible:outline-gold-dark`}
      >
        <PhoneIcon className="size-[45%]" strokeWidth={2} />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
        className={`wa-glow relative isolate ${btn} border-[#128C7E] bg-[#25D366] text-white focus-visible:outline-[#128C7E]`}
      >
        <WhatsAppIcon className="size-[50%]" />
      </a>
    </div>
  );
}
