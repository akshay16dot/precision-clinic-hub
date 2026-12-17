import ConsultationLink from "@/components/ConsultationLink";
import CraftBand from "@/components/CraftBand";

const HeroSection = () => (
  <section className="bg-black text-primary-foreground">
    <div className="mx-auto grid max-w-[1480px] max-md:min-h-[calc(100svh-8.875rem-env(safe-area-inset-bottom)-env(safe-area-inset-top))] items-center gap-3 px-5 py-6 min-[370px]:gap-5 min-[370px]:py-10 sm:px-10 md:grid-cols-[44%_1fr] md:py-14 lg:gap-8 lg:px-14 lg:py-20 xl:px-20">
      <div className="mx-auto max-w-xl text-center md:text-left">
        <p className="font-body text-xs uppercase leading-relaxed tracking-[0.16em] text-gold">
          Hamilton, New Jersey
        </p>
        <h1 className="mt-4 text-balance font-display text-[clamp(1.95rem,9.6vw,2.4rem)] md:text-[clamp(2.4rem,5vw,4.75rem)] font-light leading-[1.08] tracking-tight">
          Dental implants <span className="italic text-gold">and maxillofacial prosthetics</span>
        </h1>
        <p className="mx-auto mt-3 min-[370px]:mt-5 max-w-md text-pretty font-body text-base leading-relaxed text-primary-foreground/85 lg:mx-0">
          Dr. Akshay Parmar replaces missing teeth and helps restore chewing, speech and facial appearance after cancer treatment, surgery or injury.
        </p>
        <p className="mt-3 font-body text-sm leading-relaxed text-gold">Board-certified prosthodontist</p>
        <a href="/immediate-implant-rehabilitation/" className="mt-3 block text-balance py-2 font-body text-sm text-primary-foreground underline decoration-gold/60 underline-offset-4">
          Can I go home with a temporary front tooth?
        </a>
        <ConsultationLink className="mt-5 max-xl:hidden" />
      </div>
      <CraftBand />
    </div>
  </section>
);

export default HeroSection;
