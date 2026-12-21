import CareReview from "@/components/CareReview";
import RoutineVisit from "@/components/RoutineVisit";
import RestorativeCare from "@/components/RestorativeCare";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { usePageSEO } from "@/hooks/usePageSEO";
import type { CareGuide } from "@/data/hamiltonCare";
import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import doctor from "@/assets/dr-parmar-portrait-cutout.webp";
import { practiceLocations } from "@/data/practiceLocations";

export default function HamiltonCare({guide:g}:{guide:CareGuide}) {
  usePageSEO({title:g.title,description:g.description,path:"/"+g.slug});
  const office=practiceLocations[0];
  if (g.slug === "dental-exams-hamilton-nj") return <RoutineVisit guide={g}/>;
  const implant = g.slug === "implant-restoration-hamilton-nj";
  if (implant || g.slug === "dental-second-opinion-hamilton-nj") {
    return <CareReview key={g.slug} guide={g} implant={implant}/>;
  }
  const filling = g.slug === "tooth-colored-fillings-hamilton-nj";
  if (filling || g.slug === "dental-crowns-bridges-hamilton-nj") {
    return <RestorativeCare key={g.slug} guide={g} filling={filling}/>;
  }
  return <main className="bg-background text-navy">
    <SiteNavigation/>
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl items-end gap-x-12 px-6 sm:px-10 md:grid-cols-[1.3fr_1fr]">
        <div className="self-center py-10 lg:py-16">
          <p className="font-body text-xs tracking-[0.15em] uppercase text-gold">Meraki · Hamilton, NJ</p>
          <h1 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,4.5rem)] font-light leading-[1.03]">{g.heading} <em className="block text-gold">{g.accent}</em></h1>
          <p className="mt-5 max-w-lg font-body text-base leading-relaxed text-white/85">{g.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 font-body text-sm">
            {g.specialist ? <Link to="/contact/#consultation-request" className="inline-flex min-h-12 items-center rounded-sm bg-moss px-5 font-semibold text-navy">Request a paid consultation</Link> :
              <a className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-moss px-5 font-semibold text-navy" href={office.telephone}><Phone size={15}/>{g.slug === "preventive-dental-care-hamilton-nj" ? "Call about a cleaning" : "Call " + office.phone}</a>}
            <Link className="inline-flex min-h-11 items-center underline underline-offset-4" to={g.specialist?"/locations/hamilton/":"/contact/"}>{g.specialist?"Office details":"Choose your visit"}</Link>
          </div>
          <p className="mt-4 text-sm text-white/80">Dr. Akshay Parmar · Board-certified prosthodontist</p>
        </div>
        <img className="mx-auto hidden max-h-[480px] w-full object-contain object-bottom md:block" width="460" height="480" src={doctor} alt="Dr. Akshay Parmar" />
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-10 sm:px-10 md:grid-cols-[1.65fr_1fr] md:py-16 lg:gap-20">
      <div className="space-y-7">{g.questions.map(([q,a])=><article key={q} className="border-b border-divider pb-6">
        <h2 className="font-display text-3xl leading-tight">{q}</h2><p className="mt-3 font-body leading-relaxed text-charcoal-light">{a}</p></article>)}
        <div className="font-body text-sm leading-relaxed text-charcoal-light">Meraki · Dr. Akshay Parmar, Prosthodontist<br/>{office.address}, {office.locality} · <a className="underline" href={office.telephone}>{office.phone}</a></div>
      </div>
      <aside className="border-t-2 border-brass pt-6">
        <h2 className="font-display text-3xl">Plan your visit</h2>
        <p className="mt-3 font-body leading-relaxed text-charcoal-light">{g.specialist?"This is a paid specialist visit. Please confirm the fee, what it includes and any separate imaging charges before booking.":"Call to confirm the exam fee. Ask about separate X-ray and cleaning fees and available times."}</p>
        <Link className="my-5 block font-body text-sm underline underline-offset-4" to="/locations/hamilton/">1544 Kuser Road, Suite C3 · Hamilton, NJ</Link>
        {g.related.map(([url,label])=><Link key={url} className="flex items-center justify-between gap-2 border-t border-divider py-4 font-body text-sm hover:underline" to={"/"+url+"/"}>{label}<ArrowUpRight aria-hidden size={17}/></Link>)}
      </aside>
    </section>
    <PageFooter/>
  </main>;
}
