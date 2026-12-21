import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import CraftBand from "@/components/CraftBand";

export default function HeroSection() {
  return <>
    <section className="bg-black text-primary-foreground">
      <div className="meraki-arrival mx-auto grid max-w-[1480px] items-center gap-5 px-5 pt-9 pb-6 sm:px-10 md:grid-cols-[52%_1fr] md:py-14 lg:gap-8 lg:px-14 lg:py-12 xl:px-20">
        <div className="mx-auto text-center md:mx-0 md:text-left">
          <p className="font-body text-xs uppercase tracking-[0.18em] text-gold">Hamilton, New Jersey</p>
          <h1 className="mt-5 font-display font-light leading-[1.04] tracking-tight text-[clamp(1.58rem,8.15vw,3.7rem)] md:text-[clamp(1.8rem,4.05vw,3.95rem)]">
            Comprehensive Dentistry. <em className="block text-gold">Specialist Expertise.</em>
          </h1>
          <p className="mt-5 font-body text-sm font-medium text-white">Dr. Akshay Parmar <span className="px-1 text-gold">·</span> Board-certified prosthodontist</p>
          <p className="mx-auto mt-3 max-w-md text-pretty font-body text-base leading-relaxed text-white/80 md:mx-0">
            It’s okay if it’s been years. Come in for a checkup or talk with Dr. Parmar about missing teeth, a worn bite or a smile you’d like to change.
          </p>
          <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-x-2 border-y border-white/20 py-1 font-body text-sm text-gold md:mx-0">
            {[
              ["/dental-implants-new-jersey/", "Advanced Implants"],
              ["/full-arch-implants-new-jersey/", "All-on-4 & All-on-X"],
              ["/full-mouth-reconstruction-new-jersey/", "Full-mouth rehabilitation"],
              ["/maxillofacial-rehabilitation/", "Maxillofacial prosthetics"],
            ].map(([to, label]) => <Link key={to} to={to} className="inline-flex min-h-11 items-center justify-center text-balance leading-snug underline-offset-4 hover:underline md:justify-start">{label}</Link>)}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/60 px-4 font-body text-sm font-medium text-white hover:bg-white/10 max-[440px]:w-full" to="/dental-exams-hamilton-nj/">Dental Exams & Cleanings</Link>
            <Link className="inline-flex min-h-12 items-center justify-center rounded-sm bg-moss px-4 font-body text-sm font-semibold text-navy hover:brightness-95 max-[440px]:w-full" to="/contact/#consultation-request">Request a Specialist Visit</Link>
          </div>
          <p className="mt-3 font-body text-[13px] text-balance leading-relaxed text-white/75">Specialist consultations are paid appointments.</p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 md:justify-start">
          <Link className="inline-flex min-h-11 items-center gap-2 font-body text-sm text-gold underline underline-offset-4" to="/dental-second-opinion-hamilton-nj/">Get existing work checked <ArrowUpRight aria-hidden size={16}/></Link>
          <Link className="inline-flex min-h-11 items-center gap-2 font-body text-sm text-gold underline underline-offset-4" to="/refer-a-patient/">Refer a Patient <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[340px] md:max-w-none"><CraftBand /></div>
      </div>
    </section>
    <nav aria-label="Explore care" className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1460px] gap-px bg-white/20 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["/dental-exams-hamilton-nj/", "General Dentistry & Hygiene", "Checkups, cleaning availability and tooth-colored fillings"],
          ["/dental-implants-new-jersey/", "Advanced Implants", "Immediate placement, All-on-4 and All-on-X"],
          ["/veneers-aesthetic-reconstruction/", "Aesthetic & Restorative Dentistry", "Veneers, crowns and smile restoration"],
          ["/maxillofacial-rehabilitation/", "Maxillofacial Prosthetics", "Care after cancer surgery, adjustments and replacements"],
        ].map(([url, title, note]) => <Link key={url} to={url} className="group relative flex flex-col gap-2 bg-navy px-6 py-5 hover:bg-navy/90 sm:py-7">
          <span className="pr-5 font-display text-[1.65rem] leading-tight text-gold sm:min-h-[2.5em]">{title}</span>
          <span className="font-body text-sm leading-relaxed text-white/85">{note}</span>
          <ArrowUpRight aria-hidden size={18} className="absolute right-4 top-6 text-gold group-hover:text-white sm:top-8" />
        </Link>)}
      </div>
    </nav>
    <aside aria-label="Continuing care" className="px-5 py-5 text-center font-body text-sm leading-relaxed text-navy sm:px-10">
      <p className="mx-auto max-w-3xl text-pretty">
        <strong className="font-semibold">A note for Dr. Joseph Randazzo’s patients.</strong>{" "}
        Starting January 5, 2027, you’re welcome to continue your care with Meraki Prosthodontics at the same Hamilton office, Suite C3.
        Questions about an upcoming visit? Call <a className="whitespace-nowrap underline underline-offset-4" href="tel:+16095851616">(609) 585-1616</a>.
      </p>
    </aside>
    <div className="border-b border-divider bg-[#efece3] text-navy">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-5 sm:px-10">
        <p className="font-display text-2xl sm:text-3xl">Already have dental work?</p>
        <div className="flex flex-wrap items-center gap-x-7 font-body text-sm underline-offset-4">
          <Link className="inline-flex min-h-11 items-center gap-2 underline" to="/dental-second-opinion-hamilton-nj/">Crowns, veneers or a second opinion <ArrowUpRight aria-hidden size={16}/></Link>
          <Link className="inline-flex min-h-11 items-center gap-2 underline" to="/implant-restoration-hamilton-nj/">Implant and full-arch repairs <ArrowUpRight aria-hidden size={16}/></Link>
        </div>
      </div>
    </div>
  </>;
}
