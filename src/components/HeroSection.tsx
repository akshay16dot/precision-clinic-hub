import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import CraftBand from "@/components/CraftBand";

export default function HeroSection() {
  return <>
    <section className="bg-black text-primary-foreground">
      <div className="mx-auto grid max-w-[1480px] items-center gap-5 px-5 pt-9 pb-6 sm:px-10 md:grid-cols-[52%_1fr] md:py-14 lg:gap-8 lg:px-14 lg:py-12 xl:px-20">
        <div className="mx-auto text-center md:mx-0 md:text-left">
          <p className="font-body text-xs uppercase tracking-[0.18em] text-gold">Hamilton, New Jersey</p>
          <h1 className="mt-5 font-display font-light leading-[1.04] tracking-tight text-[clamp(1.58rem,8.15vw,3.7rem)] md:text-[clamp(1.8rem,4.05vw,3.95rem)]">
            Comprehensive Dentistry. <em className="block text-gold">Specialist Expertise.</em>
          </h1>
          <p className="mt-5 font-body text-sm font-medium text-white">Dr. Akshay Parmar <span className="px-1 text-gold">·</span> Board-certified prosthodontist</p>
          <p className="mx-auto mt-3 max-w-md text-pretty font-body text-base leading-relaxed text-white/80 md:mx-0">
            From routine dental care to advanced implant surgery and full-mouth reconstruction, experience continuity of care under one roof.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/60 px-4 font-body text-sm font-medium text-white hover:bg-white/10 max-[440px]:w-full" to="/dental-exams-hamilton-nj/">Schedule a Dental Exam</Link>
            <Link className="inline-flex min-h-12 items-center justify-center rounded-sm bg-moss px-4 font-body text-sm font-semibold text-navy hover:brightness-95 max-[440px]:w-full" to="/contact/#consultation-request">Specialist Consultation</Link>
          </div>
          <p className="mt-3 font-body text-[13px] text-balance leading-relaxed text-white/75">Specialist consultations are paid appointments.</p>
        </div>
        <div className="mx-auto w-full max-w-[340px] md:max-w-none"><CraftBand /></div>
      </div>
    </section>
    <nav aria-label="Explore care" className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1380px] px-5 sm:grid-cols-3 sm:px-10">
        {[
          ["/dental-exams-hamilton-nj/", "General dentistry", "Exams & cleanings"],
          ["/dental-implants-new-jersey/", "Implant dentistry", "Surgery & restoration"],
          ["/full-mouth-reconstruction-new-jersey/", "Prosthodontics", "Full-mouth reconstruction"],
        ].map(([url, title, note]) => <Link key={url} to={url} className="group flex items-center justify-between gap-2 border-white/20 py-4 first:border-0 max-sm:border-t sm:border-l sm:px-5 sm:py-6 lg:px-8">
          <span><span className="block font-body text-[11px] uppercase tracking-[0.15em] text-gold">{title}</span>
          <span className="mt-1 block font-display text-2xl leading-tight lg:text-[1.8rem]">{note}</span></span>
          <ArrowUpRight aria-hidden size={20} className="shrink-0 text-gold group-hover:text-white" />
        </Link>)}
      </div>
    </nav>
  </>;
}
