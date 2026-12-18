import SmartImage from "./SmartImage";

/** PB emblem (image from /public/images/logo-emblem.png) + crisp HTML wordmark. */
export default function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  const big = size === "lg";
  return (
    <span className={`inline-flex items-center ${big ? "flex-col gap-2" : "gap-[calc(var(--nav-h)*0.14)]"}`}>
      <span
        className={`relative shrink-0 ${
          big ? "h-[clamp(84px,9vw,150px)] w-[clamp(84px,9vw,150px)]" : "logo-emblem-sm"
        }`}
      >
        <SmartImage
          src="/images/logo-emblem.png"
          alt=""
          sizes={big ? "150px" : "64px"}
          className="object-contain"
          fallback={
            <span className="absolute inset-0 grid place-items-center rounded-full border border-gold/70 bg-cocoa font-logo text-gold">
              <span className={big ? "text-[clamp(2rem,3vw,3.25rem)]" : "text-xl"}>PB</span>
            </span>
          }
        />
      </span>
      <span className={`flex flex-col leading-none ${big ? "items-center" : ""}`}>
        <span
          className={`gold-text font-logo font-semibold tracking-wide ${
            big ? "text-[clamp(2.25rem,1.5rem+3vw,4.25rem)]" : "logo-word-sm"
          }`}
        >
          PREMIUM
        </span>
        <span
          className={`mt-1 flex items-center gap-2 font-logo tracking-[0.25em] text-gold-light ${
            big ? "text-[clamp(0.8rem,0.7rem+0.5vw,1.15rem)]" : "logo-sub-sm"
          }`}
        >
          <span className="h-px w-4 bg-gold/60" />
          BEAUTY HOUSE
          <span className="h-px w-4 bg-gold/60" />
        </span>
      </span>
    </span>
  );
}
