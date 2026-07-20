import { motion } from "motion/react";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import { MapPin, Truck, ArrowRight, ChefHat } from "lucide-react";
import { SubscribeForm } from "../components/subscribe-form";

const IG_URL = "https://instagram.com/jaters.ca";
const TIKTOK_URL = "https://tiktok.com/@jaters.ca";
const CONTACT_EMAIL = "contact@jaters.ca";

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gold text-charcoal">
      <Nav />
      <Hero />
      <CookBand />
      <About />
      <Signup />
      <Social />
      <Footer />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
      <span className="font-display text-2xl tracking-tight sm:text-3xl">
        JATER'S
      </span>
      <span className="flex items-center gap-2 rounded-full border-2 border-charcoal bg-charcoal px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-gold sm:text-sm">
        <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
        Coming Soon
      </span>
    </header>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-8 pt-6 sm:px-8 sm:pt-10">
      {/* floating fry cards */}
      <FryCard
        src="/images/cone-fries.jpg"
        alt="Loaded fries in a cone"
        className="left-1 top-2 hidden w-40 -rotate-12 lg:block xl:left-0"
        delay={0.5}
      />
      <FryCard
        src="/images/loaded-fries.jpg"
        alt="Loaded street fries"
        className="right-1 top-24 hidden w-44 rotate-12 lg:block xl:right-0"
        delay={0.65}
      />

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.12, delayChildren: 0.05 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <motion.span
          variants={rise}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] sm:text-sm"
        >
          <Truck className="h-4 w-4" strokeWidth={2.5} /> Durham Region · GTA
        </motion.span>

        <motion.h1
          variants={rise}
          transition={{ duration: 0.6 }}
          className="font-display text-[24vw] leading-[0.82] tracking-tight sm:text-[20vw] md:text-[15rem]"
        >
          JATER'S
        </motion.h1>

        <motion.p
          variants={rise}
          transition={{ duration: 0.5 }}
          className="mt-6 max-w-xl text-lg font-medium text-charcoal/80 sm:text-xl"
        >
          Fry-focused street food, fresh out the fryer. We're firing up the
          truck and rolling into the streets soon.
        </motion.p>

        <motion.div
          variants={rise}
          transition={{ duration: 0.5 }}
          className="mt-8 w-full max-w-lg"
        >
          <p className="mb-3 font-display text-xl tracking-wide sm:text-2xl">
            BE FIRST IN LINE
          </p>
          <SubscribeForm variant="dark" />
          <p className="mt-3 text-sm font-medium text-charcoal/60">
            No spam. Just a heads-up when the fryer's on.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FryCard({
  src,
  alt,
  className,
  delay,
}: {
  src: string;
  alt: string;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: "backOut" }}
      className={`absolute z-0 ${className}`}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="overflow-hidden rounded-3xl border-[3px] border-charcoal shadow-hard"
      >
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

function CookBand() {
  const words = ["CRISPY", "GOLDEN", "LOADED", "HOT & FRESH", "STREET FRIES"];
  return (
    <section className="relative mt-8 border-y-[3px] border-charcoal bg-charcoal py-14 text-cream sm:py-20">
      {/* scrolling marquee */}
      <div className="flex overflow-hidden whitespace-nowrap opacity-90">
        <div className="animate-marquee flex shrink-0">
          {[...words, ...words].map((w, i) => (
            <span
              key={i}
              className="mx-6 font-display text-2xl tracking-wide text-gold sm:text-3xl"
            >
              {w}
              <span className="mx-6 text-cream/40">•</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex shrink-0" aria-hidden>
          {[...words, ...words].map((w, i) => (
            <span
              key={i}
              className="mx-6 font-display text-2xl tracking-wide text-gold sm:text-3xl"
            >
              {w}
              <span className="mx-6 text-cream/40">•</span>
            </span>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "backOut" }}
        className="mx-auto flex max-w-6xl flex-col items-center px-5 py-10 text-center sm:py-12"
      >
        <ChefHat className="mb-2 h-10 w-10 text-gold" strokeWidth={2} />
        <p className="font-script text-6xl leading-none text-gold sm:text-8xl md:text-9xl">
          let us cook..
        </p>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full border-2 border-charcoal bg-cream px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]">
            The Story
          </span>
          <h2 className="font-display text-5xl leading-[0.9] sm:text-6xl">
            ALL ABOUT
            <br />
            THE <span className="font-script text-amber">fries</span>
          </h2>
          <p className="mt-6 text-lg font-medium leading-relaxed text-charcoal/80">
            Jater's is a fry-focused street-food concept starting where the best
            ones do — out of a food truck. We're kicking things off in Durham
            Region and across the GTA, with a storefront in the plans once we've
            fed enough of you.
          </p>
          <p className="mt-4 text-lg font-medium leading-relaxed text-charcoal/80">
            Built by someone with real kitchen and QSR management experience —
            so behind the playful vibe is a serious obsession with getting every
            batch crispy, golden, and done right.
          </p>
          <div className="mt-7 flex items-center gap-2 font-semibold text-charcoal">
            <MapPin className="h-5 w-5 text-amber" strokeWidth={2.5} />
            Oshawa &amp; Durham Region, Ontario
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem] border-[3px] border-charcoal shadow-hard">
            <img
              src="/images/cheese-fries.jpg"
              alt="Loaded cheese fries"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 rotate-[-6deg] rounded-2xl border-[3px] border-charcoal bg-gold px-5 py-3 font-display text-xl shadow-hard-sm sm:text-2xl">
            EST. 2026
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Signup() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="rounded-[2rem] border-[3px] border-charcoal bg-charcoal px-6 py-12 text-center text-cream shadow-hard sm:px-14 sm:py-16"
      >
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-gold bg-transparent px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
          <Truck className="h-4 w-4" strokeWidth={2.5} /> Launch List
        </span>
        <h2 className="font-display text-4xl leading-[0.95] sm:text-6xl">
          BE FIRST IN LINE WHEN
          <br className="hidden sm:block" /> WE HIT THE{" "}
          <span className="font-script text-gold">streets</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-cream/70">
          Drop your email and we'll ping you the moment the truck's location and
          launch date go live.
        </p>
        <div className="mx-auto mt-8 max-w-lg">
          <SubscribeForm variant="cream" />
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Social() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 text-center sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-4xl sm:text-5xl">
          FOLLOW THE <span className="font-script text-amber">build-out</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg font-medium text-charcoal/70">
          Behind-the-scenes of the truck, taste tests, and the road to launch.
          Come along.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <SocialButton
            href={IG_URL}
            label="@jaters.ca"
            sub="Instagram"
            icon={<FaInstagram className="h-6 w-6" />}
          />
          <SocialButton
            href={TIKTOK_URL}
            label="@jaters.ca"
            sub="TikTok"
            icon={<FaTiktok className="h-5 w-5" />}
          />
        </div>
      </motion.div>
    </section>
  );
}

function SocialButton({
  href,
  label,
  sub,
  icon,
}: {
  href: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full items-center gap-4 rounded-2xl border-[3px] border-charcoal bg-cream px-6 py-4 text-left transition-all hover:-translate-y-1 hover:shadow-hard-sm sm:w-64"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-charcoal bg-gold text-charcoal">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-widest text-charcoal/50">
          {sub}
        </span>
        <span className="block truncate text-lg font-bold">{label}</span>
      </span>
      <ArrowRight
        className="ml-auto h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
        strokeWidth={2.5}
      />
    </a>
  );
}

/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t-[3px] border-charcoal bg-charcoal text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 sm:flex-row sm:justify-between sm:px-8">
        <span className="font-display text-3xl tracking-tight text-gold">
          JATER'S
        </span>
        <div className="flex items-center gap-5">
          <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-gold">
            <FaInstagram className="h-6 w-6" />
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="transition-colors hover:text-gold">
            <FaTiktok className="h-5 w-5" />
          </a>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-cream/80 transition-colors hover:text-gold"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
      <div className="border-t border-cream/15 px-5 py-5 text-center text-sm font-medium text-cream/50">
        Jater's © 2026 · Made with grease &amp; hustle in Durham Region, ON
      </div>
    </footer>
  );
}

export default Index;
