import type { ComponentType, SVGProps } from "react";
import Navbar from "./components/Navbar";
import Logo from "./components/Logo";
import FooterGroup from "./components/FooterGroup";
import SmartImage from "./components/SmartImage";
import WhatsAppButton from "./components/WhatsAppButton";
import TestimonialSlider, { type Testimonial } from "./components/TestimonialSlider";
import {
  BowlIcon,
  CrownIcon,
  FlaskIcon,
  FlowerIcon,
  GearIcon,
  HeartIcon,
  InstagramIcon,
  LeafIcon,
  LotusIcon,
  MailIcon,
  MapPinIcon,
  MoonIcon,
  PackageIcon,
  PhoneIcon,
  ShieldIcon,
  SoapIcon,
  SparkleIcon,
  SproutIcon,
} from "./components/Icons";
import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_EMBED,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  STORE_LINES,
} from "./site";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroFeatures: { icon: Icon; label: string }[] = [
  { icon: LeafIcon, label: "Natural Ingredients" },
  { icon: FlaskIcon, label: "Skin Friendly Formulas" },
  { icon: ShieldIcon, label: "Gentle & Effective" },
];

const soaps = [
  { name: "D-tan Soap", desc: "Removes tan and brightens skin", img: "soap-dtan" },
  { name: "Bridal Ubtan Soap", desc: "Gives natural bridal glow and even skin tone", img: "soap-ubtan" },
  { name: "Skin Whitening Soap", desc: "Helps in achieving brighter and clear skin", img: "soap-whitening" },
  { name: "Korean Soap", desc: "For smooth, clear and glass-like skin", img: "soap-korean" },
  { name: "Charcoal Soap", desc: "Detoxifies, deep cleanses and controls oil", img: "soap-charcoal" },
  { name: "Moroccan Soap", desc: "Nourishes, hydrates and rejuvenates skin", img: "soap-moroccan" },
];

const creams: { icon: Icon; name: string; desc: string }[] = [
  { icon: MoonIcon, name: "Night Creame", desc: "Repairs and rejuvenates skin overnight." },
  { icon: FlowerIcon, name: "Korean Creame", desc: "For a smooth, hydrated and glass-like glow." },
  { icon: CrownIcon, name: "Bridal Creame", desc: "Gives an instant radiant and fresh look." },
  { icon: SproutIcon, name: "Saffron Creame", desc: "Enriched with saffron for bright, even-toned skin." },
];

const reasons: { icon: Icon; title: string; desc: string }[] = [
  { icon: LeafIcon, title: "Premium Ingredients", desc: "Safe, effective and skin loving." },
  { icon: FlaskIcon, title: "Handcrafted Formulas", desc: "Made with care and expertise." },
  { icon: SparkleIcon, title: "Visible Results", desc: "Healthy, glowing and smoother skin." },
  { icon: HeartIcon, title: "Custom Options", desc: "Get soaps and creams as per your skin needs." },
];

const aboutBadges: { icon: Icon; label: string }[] = [
  { icon: LeafIcon, label: "Natural Care" },
  { icon: ShieldIcon, label: "Trusted Quality" },
  { icon: LotusIcon, label: "Skin Wellness" },
];

const steps: { icon: Icon; title: string; sub: string }[] = [
  { icon: LeafIcon, title: "Select", sub: "Natural Ingredients" },
  { icon: BowlIcon, title: "Prepare", sub: "Skin-Friendly Formulas" },
  { icon: SoapIcon, title: "Handcraft", sub: "in Small Batches" },
  { icon: ShieldIcon, title: "Quality", sub: "& Safety Check" },
  { icon: PackageIcon, title: "Deliver", sub: "Fresh to You" },
];

// Sample reviews: replace with real customer reviews before going live.
const testimonials: Testimonial[] = [
  { quote: "The bridal cream gave my skin an instant glow. Absolutely loved it!", name: "Afiya K." },
  { quote: "Their Korean soap is amazing! My skin feels so smooth and clear.", name: "Sana R." },
  { quote: "I use the D-tan soap regularly and it really works. Highly recommended!", name: "Neha P." },
  { quote: "The charcoal soap keeps my oily skin in control. My face feels fresh all day.", name: "Ritika M." },
  { quote: "I got a customized soap for my sensitive skin and it suits me perfectly.", name: "Fatima S." },
  { quote: "The saffron cream has made my skin brighter and more even-toned.", name: "Priya D." },
  { quote: "The night cream is so light and nourishing. I wake up with soft, glowing skin.", name: "Zoya A." },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Soaps />
        <Creams />
        <WhyChoose />
        <CustomSoaps />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-cocoa text-on-dark">
      {/* Mobile: portrait image on top, no face crop */}
      <div className="relative aspect-[3/4] w-full sm:hidden">
        <SmartImage
          src="/images/hero-mobile.webp"
          alt="Smiling woman with glowing skin surrounded by pink lilies"
          sizes="100vw"
          preload
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cocoa to-transparent" />
      </div>

      {/* Tablet: full wide image on top (16:9, nothing cropped) */}
      <div className="relative hidden aspect-[16/9] w-full sm:block lg:hidden">
        <SmartImage
          src="/images/hero-desktop.webp"
          alt="Smiling woman with glowing skin surrounded by pink lilies"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cocoa to-transparent" />
      </div>

      {/* Desktop: wide image behind text */}
      <div className="absolute inset-0 -z-10 hidden lg:block">
        <SmartImage
          src="/images/hero-desktop.webp"
          alt="Smiling woman with glowing skin surrounded by pink lilies"
          sizes="100vw"
          preload
          className="object-cover object-[75%_15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cocoa via-cocoa/80 via-35% to-transparent to-65%" />
      </div>

      <div className="container-main relative flex flex-col items-center pb-12 text-center lg:min-h-[min(82vh,960px)] lg:items-start lg:justify-center lg:py-16 lg:text-left">
        <div className="-mt-16 flex w-full max-w-xl flex-col items-center sm:-mt-24 lg:mt-0 3xl:max-w-2xl">
          <Logo size="lg" />
          <p className="mt-5 font-heading text-[clamp(1.25rem,1rem+1vw,2rem)] italic text-gold-light">
            Look Beautiful <span aria-hidden="true" className="mx-2">&bull;</span> Feel Confident
          </p>
          <p className="mt-4 max-w-[42ch] text-body text-on-dark">
            Handcrafted skincare with premium ingredients for naturally healthy, glowing and youthful skin.
          </p>
          <a href="#soaps" className="btn-gold mt-7">
            Explore Our Products
          </a>

          <ul className="mt-10 grid w-full grid-cols-3 gap-3 border-t border-gold/20 pt-6 sm:gap-6">
            {heroFeatures.map(({ icon: I, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
                <I className="h-7 w-7 shrink-0 text-gold 3xl:h-9 3xl:w-9" />
                <span className="text-tiny leading-snug text-on-dark-muted">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Soaps ---------- */
function Soaps() {
  return (
    <section id="soaps" className="section-pad bg-gradient-to-b from-cream to-cream-2">
      <div className="container-main">
        <SectionHeading eyebrow="Our Soap Collection" title="Handcrafted Soaps for Clean, Bright & Healthy Skin" />

        {/* 6 products: 2 cols mobile, 3 tablet/laptop, 6 in one row from 1280px (as per design) */}
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-6 xl:gap-6">
          {soaps.map((s) => (
            <li key={s.name}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#fdf6ec] shadow-[0_10px_30px_-18px_rgb(43_29_20/0.45)] ring-1 ring-gold/20">
                <div className="relative aspect-[4/5] sm:aspect-square w-full overflow-hidden bg-cream-2">
                  <SmartImage
                    src={`/images/${s.img}.webp`}
                    alt={s.name}
                    sizes="(max-width: 640px) 46vw, (max-width: 1280px) 30vw, 300px"
                    className="object-cover object-center transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2.5 py-3 text-center sm:px-3 sm:py-3.5">
                  <h3 className="text-balance font-heading text-[clamp(0.95rem,0.9rem+0.25vw,1.15rem)] font-semibold leading-snug text-ink">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-pretty text-tiny leading-snug text-ink-muted">{s.desc}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <a
            href="#custom"
            className="focus-ring inline-flex min-h-12 items-center gap-3 rounded-full border border-gold/40 bg-gradient-to-r from-[#f8e2bd] to-[#f2cf93] px-6 py-2 text-body text-ink shadow-sm transition hover:shadow-md"
          >
            <GearIcon className="h-6 w-6 shrink-0 text-gold-dark" />
            <span>
              We also give you <strong className="font-semibold">Customize Soaps</strong>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Creams ---------- */
function Creams() {
  return (
    <section id="creams" className="section-pad bg-gradient-to-br from-cocoa via-cocoa-2 to-cocoa text-on-dark">
      <div className="container-main">
        <SectionHeading dark eyebrow="Our Cream Collection" title="Nourishing Creams for Healthy, Radiant Skin" />

        {/* xl+ (1280px): image left, 4 compact cards right, both ending at the same height.
            The row is as tall as the 2:1 image; cards stretch to fill it.
            Below 1280px: image on top (nothing cropped), cards in a 2x2 grid. */}
        <div className="mt-10 grid gap-5 lg:mt-14 xl:grid-cols-[1.6fr_1fr] xl:gap-8">
          <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl ring-1 ring-gold/20 xl:h-full">
            <SmartImage
              src="/images/creams-collection.webp"
              alt="Night, Korean, Bridal and Saffron cream jars on a marble stand with flowers"
              sizes="(max-width: 1280px) 92vw, 60vw"
              className="object-cover object-center"
            />
          </div>

          <ul className="grid grid-cols-2 gap-3 xl:grid-cols-1 xl:grid-rows-4">
            {creams.map(({ icon: I, name, desc }) => (
              <li
                key={name}
                className="flex flex-col items-center gap-2 rounded-2xl border border-gold/20 bg-white/[0.04] px-3 py-4 text-center transition-colors hover:border-gold/45 sm:flex-row sm:gap-4 sm:px-4 sm:py-3 sm:text-left xl:px-5 3xl:px-6"
              >
                <span className="grid h-[clamp(40px,2.6vw,56px)] w-[clamp(40px,2.6vw,56px)] shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                  <I className="h-1/2 w-1/2" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[clamp(1.05rem,0.95rem+0.4vw,1.4rem)] font-semibold leading-tight text-on-dark">
                    {name}
                  </h3>
                  <p className="mt-1 text-tiny leading-snug text-on-dark-muted 3xl:text-small">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why choose ---------- */
function WhyChoose() {
  return (
    <section id="why" className="section-pad bg-cream">
      <div className="container-main">
        <SectionHeading title="Why Choose Premium Beauty House?" />
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-gold/25">
          {reasons.map(({ icon: I, title, desc }) => (
            <li key={title} className="flex flex-col items-center px-2 text-center lg:px-6">
              <span className="grid h-[clamp(56px,4vw,72px)] w-[clamp(56px,4vw,72px)] place-items-center rounded-full border border-gold/50 bg-white text-gold-dark">
                <I className="h-1/2 w-1/2" />
              </span>
              <h3 className="mt-4 font-heading text-h3 font-semibold text-ink">{title}</h3>
              <p className="mt-1 max-w-[24ch] text-small text-ink-muted">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Custom soaps ---------- */
const customPoints: { icon: Icon; title: string; desc: string }[] = [
  { icon: LeafIcon, title: "Your Ingredients", desc: "Pick the herbs, oils and butters you like." },
  { icon: FlowerIcon, title: "Your Fragrance", desc: "Choose a scent you love, or none at all." },
  { icon: HeartIcon, title: "Your Skin Type", desc: "Made for dry, oily or sensitive skin." },
];

function CustomSoaps() {
  return (
    <section id="custom" className="relative overflow-hidden bg-cocoa-2 text-on-dark">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_100%,rgb(217_166_70/0.22),transparent_55%)]" />
      <div className="container-main section-pad relative grid items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-14 3xl:gap-20">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl ring-1 ring-gold/20">
          <SmartImage
            src="/images/custom-soaps.webp"
            alt="Handmade soap bars tied with twine, with oil bottle and pink flowers"
            sizes="(max-width: 1024px) 92vw, 45vw"
            className="object-cover object-center"
          />
        </div>

        <div>
          <span className="inline-block rounded-full border border-gold/50 px-4 py-1 text-small font-medium text-gold-light">
            Customize With Us
          </span>
          <h2 className="mt-4 max-w-[18ch] font-heading text-[clamp(1.875rem,1.3rem+2vw,3.5rem)] font-semibold leading-tight text-gold-light">
            Get Your Own Customized Soaps
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-on-dark">
            Have a special skin need? We create personalized soaps with ingredients and benefits you prefer.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:gap-4">
            {customPoints.map(({ icon: I, title, desc }) => (
              <li key={title} className="rounded-xl border border-gold/20 bg-white/[0.04] p-4 3xl:p-5">
                <I className="h-7 w-7 text-gold 3xl:h-9 3xl:w-9" />
                <h3 className="mt-3 text-body font-semibold text-on-dark">{title}</h3>
                <p className="mt-1 text-small leading-snug text-on-dark-muted">{desc}</p>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn-gold mt-8">
            Request a Custom Soap
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="section-pad bg-cream">
      <div className="container-main grid items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-14 3xl:gap-20">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_20px_40px_-24px_rgb(43_29_20/0.5)]">
          <SmartImage
            src="/images/about.webp"
            alt="Bowl of handmade cream with saffron strands and flowers"
            sizes="(max-width: 1024px) 92vw, 45vw"
            className="object-cover object-center"
          />
        </div>
        <div>
          <p className="eyebrow text-gold-dark">Our Story</p>
          <h2 className="mt-2 font-heading text-[clamp(1.875rem,1.3rem+2vw,3.5rem)] font-semibold leading-tight text-ink">
            About Us
          </h2>
          <p className="mt-4 max-w-[60ch] text-lead text-ink">
            Premium Beauty House is a Goa-based skincare brand dedicated to offering high-quality, handmade soaps and
            creams. We combine traditional ingredients with modern care to deliver effective, gentle and luxurious
            skincare for every skin type.
          </p>
          <p className="mt-4 max-w-[60ch] text-body text-ink-muted">
            Every product is handcrafted in small batches, so it reaches you fresh, pure and full of goodness.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-3 lg:gap-4">
            {aboutBadges.map(({ icon: I, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-3 rounded-xl border border-gold/25 bg-white/70 px-2 py-5 text-center"
              >
                <span className="grid h-[clamp(44px,3.2vw,60px)] w-[clamp(44px,3.2vw,60px)] place-items-center rounded-full bg-gold/10 text-gold-dark">
                  <I className="h-1/2 w-1/2" />
                </span>
                <span className="text-small font-semibold text-ink">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
function Process() {
  return (
    <section id="process" className="section-pad bg-cocoa text-on-dark">
      <div className="container-main">
        <SectionHeading
          dark
          title="Our Process"
          sub="From carefully selected ingredients to handcrafted products, we ensure purity, safety and quality in every batch."
        />
        <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map(({ icon: I, title, sub }, i) => (
            <li
              key={title}
              className={`relative flex flex-col items-center text-center ${
                i === steps.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              {/* connector line between steps (desktop) */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[calc(50%+clamp(36px,3vw,48px))] right-[calc(-50%+clamp(36px,3vw,48px))] top-[clamp(28px,2.25vw,36px)] hidden border-t border-dashed border-gold/40 lg:block"
                />
              )}
              <span className="grid h-[clamp(56px,4.5vw,72px)] w-[clamp(56px,4.5vw,72px)] place-items-center rounded-full border border-gold/60 bg-cocoa-2 text-gold">
                <I className="h-1/2 w-1/2" />
              </span>
              <span className="mt-3 text-body font-semibold text-on-dark">{title}</span>
              <span className="text-small text-on-dark-muted">{sub}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-gradient-to-b from-cream to-cream-2">
      <div className="container-main">
        <SectionHeading title="What Our Customers Say" />
        <div className="mt-8 lg:mt-10">
          <TestimonialSlider items={testimonials} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const row = "flex min-h-11 items-center gap-3 text-body text-ink hover:text-gold-dark break-all";
  return (
    <section id="contact" className="section-pad bg-cream">
      <div className="container-main grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr] lg:gap-12">
        <div>
          <h2 className="font-heading text-h2 font-semibold text-ink">Get in Touch</h2>
          <ul className="mt-5 space-y-2">
            <li>
              <a href={`tel:${PHONE_TEL}`} className={row}>
                <PhoneIcon className="h-6 w-6 shrink-0 text-gold-dark" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={row}>
                <MailIcon className="h-6 w-6 shrink-0 text-gold-dark" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={row}>
                <InstagramIcon className="h-6 w-6 shrink-0 text-gold-dark" />
                {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-h2 font-semibold text-ink">Our Store</h2>
          <address className="mt-5 flex gap-3 text-body not-italic text-ink">
            <MapPinIcon className="mt-1 h-6 w-6 shrink-0 text-gold-dark" />
            <span>
              {STORE_LINES.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </address>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6">
            View on Google Maps
          </a>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e8e4dc] shadow-[0_20px_40px_-24px_rgb(43_29_20/0.5)] ring-1 ring-gold/20 md:col-span-2 md:aspect-[16/7] lg:col-span-1 lg:aspect-[4/3]">
          <iframe
            title="Premium Beauty House store location on Google Maps"
            src={MAPS_EMBED}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 block h-full w-full min-h-full min-w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const link = "inline-flex min-h-10 items-center text-small text-on-dark-muted hover:text-gold-light";
  return (
    <footer className="relative overflow-hidden bg-cocoa text-on-dark">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgb(217_166_70/0.18),transparent_60%)]" />
      {/* Mobile: logo + stacked accordions. md: 4 open columns under logo. lg: 5 columns. */}
      <div className="container-main relative grid py-10 md:grid-cols-4 md:gap-8 md:py-12 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr_1.2fr] lg:py-16">
        <div className="mb-6 md:col-span-4 md:mb-0 lg:col-span-1">
          <a href="#home" className="focus-ring inline-block rounded" aria-label="Back to top">
            <Logo />
          </a>
          <p className="mt-4 max-w-[32ch] text-small text-on-dark-muted">
            Handcrafted soaps and creams, made with love in Goa.
          </p>
        </div>

        <FooterGroup title="Quick Links">
          <ul>
            {[
              ["Home", "#home"],
              ["Products", "#soaps"],
              ["About Us", "#about"],
              ["Testimonials", "#testimonials"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} className={link}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </FooterGroup>

        <FooterGroup title="Products">
          <ul>
            {[
              ["Soaps", "#soaps"],
              ["Creams", "#creams"],
              ["Customize Soaps", "#custom"],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} className={link}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </FooterGroup>

        <FooterGroup title="Contact Us">
          <ul>
            <li>
              <a href={`tel:${PHONE_TEL}`} className={`${link} gap-2`}>
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={`${link} gap-2 break-all`}>
                <MailIcon className="h-4 w-4 shrink-0 text-gold" />
                {EMAIL}
              </a>
            </li>
          </ul>
        </FooterGroup>

        <div className="border-b border-gold/15 md:border-0">
          <FooterGroup title="Follow Us">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${link} gap-2`}>
              <InstagramIcon className="h-5 w-5 shrink-0 text-gold" />
              {INSTAGRAM_HANDLE}
            </a>
          </FooterGroup>
        </div>
      </div>

      <div className="relative border-t border-gold/15">
        <p className="container-main py-5 text-center text-tiny text-on-dark-muted">
          &copy; 2026 Premium Beauty House. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

/* ---------- Shared ---------- */
function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      {eyebrow && <p className={`eyebrow ${dark ? "text-gold-light" : "text-ink"}`}>{eyebrow}</p>}
      <h2
        className={`mt-2 max-w-[24ch] text-balance font-heading text-h2 font-semibold leading-tight ${
          dark ? "text-gold-light" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {sub && <p className={`mt-3 max-w-[65ch] text-body ${dark ? "text-on-dark" : "text-ink-muted"}`}>{sub}</p>}
    </div>
  );
}
