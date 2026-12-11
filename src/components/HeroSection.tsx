import { Link } from "react-router-dom";
import heroPortrait from "@/assets/dr-parmar-hero.jpg";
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
  <section className="relative overflow-hidden bg-navy lg:grid lg:grid-cols-[54%_46%]">
    <div className="mx-auto flex w-full max-w-2xl flex-col justify-center px-5 pb-8 pt-7 sm:px-10 sm:py-12 lg:px-14 lg:py-20 xl:px-20">
      <div className="grid grid-cols-[minmax(0,1fr)_88px] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_112px] lg:block">
        <div>
          <p className="mb-2 font-body text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-gold sm:mb-4">
            Hamilton, New Jersey
          </p>
          <h1 className="font-display text-[clamp(2rem,7vw,3.5rem)] font-light leading-[1.04] tracking-tight text-primary-foreground lg:text-6xl">
            Restoring what you’ve lost, <span className="italic text-gold">with heart.</span>
          </h1>
        </div>
        <img
          src={heroPortrait}
          alt="Dr. Akshay Parmar, board-certified prosthodontist in Hamilton Township, NJ"
          width="112"
          height="132"
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-sm object-cover object-[center_20%] lg:hidden"
        />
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

    <div className="relative hidden items-center justify-center py-16 pr-10 lg:flex">
      <div className="rounded-t-[999px] border border-gold p-3">
        <img src={heroPortrait} alt="" aria-hidden="true" className="h-[600px] w-[440px] rounded-t-[999px] object-cover object-[center_22%]" />
      </div>
    </div>
  </section>
);

export default HeroSection;
