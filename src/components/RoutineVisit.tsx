import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import type { CareGuide } from "@/data/hamiltonCare";
import { practiceLocations } from "@/data/practiceLocations";
import SiteNavigation from "./SiteNavigation";
import PageFooter from "./PageFooter";
import doctor from "@/assets/dr-parmar-portrait-cutout.webp";

const office = practiceLocations[0];

export default function RoutineVisit({ guide }: { guide: CareGuide }) {
  return <main className="bg-background text-navy">
    <SiteNavigation />
    <section className="bg-navy text-white">
      <div className="meraki-arrival mx-auto grid max-w-6xl items-end gap-x-10 px-5 sm:px-10 md:grid-cols-[1.3fr_1fr]">
        <div className="self-center py-10 lg:py-16">
          <p className="font-body text-xs uppercase tracking-[.16em] text-gold">General dentistry · Hamilton, NJ</p>
          <h1 className="mt-4 font-display text-[clamp(2.65rem,5vw,4.6rem)] font-light leading-[1.04]">Dental exams <em className="block text-gold">&amp; cleanings</em></h1>
          <p className="mt-5 max-w-lg font-body text-base leading-relaxed text-white/90">It’s okay to come back after a long break. Start with a checkup. We’ll listen to your concerns, examine your teeth and talk through what needs attention first.</p>
          <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-white/90">Nervous? Ask us to explain each step and agree on a signal to pause. Nitrous oxide (laughing gas) is available on site.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-moss px-5 font-body text-sm font-semibold text-navy" href={office.telephone}><Phone size={16}/>Call {office.phone} for an exam</a>
            <Link className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4" to="/locations/hamilton/">Office &amp; directions <ArrowUpRight size={15}/></Link>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">Want a <Link className="underline underline-offset-4" to="/preventive-dental-care-hamilton-nj/">cleaning</Link> too? Ask us to check the hygiene schedule when you call. A separate visit may be needed.</p>
        </div>
        <img src={doctor} alt="Dr. Akshay Parmar, board-certified prosthodontist" width="460" height="480" className="mx-auto hidden max-h-[490px] w-full object-contain object-bottom md:block"/>
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-10 sm:px-10 md:grid-cols-[1.4fr_1fr] lg:gap-20 lg:py-16">
      <div>
        <h2 className="mb-6 font-display text-4xl">Before your visit</h2>
        {guide.questions.map(([q,a])=><details key={q} className="group border-t border-divider py-4" open={q==="What will my visit cost?"}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl leading-tight">
            {q}<span aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 font-body leading-relaxed text-charcoal-light">{a}</p>
        </details>)}
      </div>
      <aside className="bg-[#ecefe6] p-6 sm:p-8">
        <h2 className="font-display text-3xl leading-tight">Something specific on your mind?</h2>
        <p className="my-4 text-sm leading-relaxed">For a small chip or an old filling, start with an exam. For a second opinion on extensive work or an implant problem, ask about a separate paid specialist consultation.</p>
        {[
          ["tooth-colored-fillings-hamilton-nj","Fillings and small repairs"],
          ["dental-crowns-bridges-hamilton-nj","Crowns and bridges"],
          ["preventive-dental-care-hamilton-nj","Ongoing care and hygiene"],
          ["dental-second-opinion-hamilton-nj","Review my existing dental work"],
          ["new-patients-hamilton-nj","My first visit"]
        ].map(([path,label])=><Link key={path} to={"/"+path+"/"} className="flex items-center justify-between gap-3 border-t border-navy/20 py-4 font-body text-sm hover:underline">{label}<ArrowUpRight size={16}/></Link>)}
      </aside>
    </section>
    <section className="border-t border-divider px-5 py-10 text-center">
      <h2 className="font-display text-3xl">Meraki Prosthodontics</h2>
      <p className="my-2 font-body text-sm">{office.address}, {office.locality}</p>
      <a className="inline-flex min-h-12 items-center gap-2 text-base underline underline-offset-4" href={office.telephone}><Phone size={16}/>{office.phone}</a>
    </section>
    <PageFooter/>
  </main>;
}
