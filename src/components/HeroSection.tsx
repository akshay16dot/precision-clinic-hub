import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroCutout from "@/assets/dr-parmar-hero-cutout.webp";
import fullArchFeature from "@/assets/full-arch-restoration-feature.webp";
import ConsultationLink from "@/components/ConsultationLink";
import { consultInfo } from "@/data/practiceLocations";

const trustPoints = [
  "Led by Dr. Akshay Parmar, board-certified prosthodontist",
  "Straumann and MegaGen implant systems",
  "In-house digital design and fabrication",
  "Fellowship-trained at Memorial Sloan Kettering",
];

const HeroSection = () => (
  <section className="relative overflow-hidden bg-navy lg:grid lg:min-h-[calc(100vh-77px)] lg:grid-cols-[52%_48%]">
    <div className="hero-stagger mx-auto flex w-full max-w-2xl flex-col justify-center px-5 pb-8 pt-7 sm:px-10 sm:py-12 lg:px-14 lg:py-20 xl:px-20">
      <div className="block">
        <div>
          <p className="mb-2 font-body text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-gold sm:mb-4">
            Hamilton, New Jersey
          </p>
          <h1 className="font-display text-[clamp(2.4rem,8vw,4.75rem)] font-light leading-[1.04] tracking-tight text-primary-foreground lg:text-7xl">
            Restoring what you’ve lost, <span className="italic text-gold">with heart.</span>
          </h1>
        </div>
      </div>

      <p className="mt-4 max-w-md font-body text-base leading-relaxed text-primary-foreground/85 sm:mt-6">
        Implants, full-arch teeth, veneers and facial prosthetics, planned, placed and finished by one specialist.
      </p>

      <ul className="mb-5 mt-4 max-w-md space-y-2 font-body text-sm leading-snug text-primary-foreground sm:mb-6">
        {trustPoints.map((point) => (
          <li key={point} className="flex gap-3">
            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-start gap-1 sm:gap-3">
        <ConsultationLink className="w-full sm:w-auto" />
        <p className="max-w-md font-body text-sm leading-relaxed text-primary-foreground/80">{consultInfo.short}</p>
        <Link to="/clinical-assessment" className="inline-flex min-h-11 items-center font-body text-sm text-primary-foreground underline underline-offset-4">
          Take a 2-minute online assessment
        </Link>
      </div>

      <Link to="/full-arch-implants-new-jersey" className="mt-4 flex min-h-16 max-w-sm items-center overflow-hidden rounded-sm border border-white/20 text-primary-foreground hover:border-white/60 sm:mt-6">
        <img src={fullArchFeature} alt="" width="1440" height="960" className="aspect-[4/3] w-20 shrink-0 self-stretch bg-black object-cover object-top" />
        <span className="px-3 py-2 text-sm font-medium leading-snug">Explore All-on-4 and full-arch implants</span>
      </Link>
    </div>

    {/* Arch with Dr. Parmar stepping out of it: the head rises above the arch line for depth. */}
    <div className="relative h-[420px] sm:h-[520px] lg:h-auto">
      <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[74%] w-[70%] max-w-[520px] -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0, scaleY: 0.86 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "bottom" }}
          className="h-full w-full rounded-t-[999px] border border-gold/70 bg-navy-light/50"
        />
      </div>
      <div className="absolute bottom-0 left-[44%] h-[92%] -translate-x-1/2 lg:h-[84%]">
        <motion.img
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          src={heroCutout}
          alt="Dr. Akshay Parmar, board-certified prosthodontist in Hamilton Township, NJ"
          width="1359"
          height="1240"
          fetchPriority="high"
          className="h-full w-auto max-w-none object-contain object-bottom"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;
