import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import SiteNavigation from "./SiteNavigation";
import PageFooter from "./PageFooter";
import ConsultationLink from "./ConsultationLink";
import { practiceLocations } from "@/data/practiceLocations";
import type { CareGuide } from "@/data/hamiltonCare";

const office = practiceLocations[0];
const choices = [
  ["Crown, bridge or veneer", "A chip, a different bite or a change in appearance", "Tell us what feels different and when you first noticed it. A dentist can check the tooth and the restoration. If you’re considering replacing several restorations, ask for a specialist review.", "/dental-crowns-bridges-hamilton-nj/", "Explore crowns and bridges"],
  ["Implant tooth", "A loose or chipped implant crown", "Call promptly if an implant tooth moves or hurts. The crown, the connector and the implant itself need separate consideration. If you have an implant card, keep it handy.", "/implant-restoration-hamilton-nj/", "Review an implant restoration"],
  ["All-on-4 or full arch", "A change in fit, comfort or cleaning", "Even if your bridge was made elsewhere, you can ask us to assess it. We’ll discuss the bite, how the bridge fits and how you clean around it. Whether a repair is possible depends on the findings and parts available.", "/implant-restoration-hamilton-nj/", "Review a full-arch bridge"],
  ["Obturator or facial prosthesis", "An adjustment or replacement after treatment", "If a prosthesis feels different or is harder to wear, call to arrange a fit review. Tell the office if your surgical or oncology team has a time frame for the visit.", "/maxillofacial-rehabilitation/", "Oral and facial prosthetics"],
  ["Proposed treatment", "A second opinion before you decide", "Bring the proposed plan and questions about what can be preserved, which steps come first and what alternatives are available. Ask us how to transfer previous images securely.", "/full-mouth-reconstruction-new-jersey/", "Explore full-mouth care"],
] as const;

export default function CareReview({guide:g, implant}:{guide:CareGuide;implant:boolean}) {
  const location = useLocation();
  const [index, setIndex] = useState(implant ? (location.state?.fromArchPage ? 2 : 1) : 0);
  const [, question, detail, url, label] = choices[index];
  return <main className="bg-background text-navy">
    <SiteNavigation/>
    <section className="meraki-arrival mx-auto max-w-6xl px-5 py-9 sm:px-10 lg:py-16">
      <p className="font-body text-xs uppercase tracking-[.16em] text-brass">Meraki · Hamilton, NJ</p>
      <h1 className="mt-4 max-w-4xl text-balance font-display text-[clamp(2.45rem,5vw,4.5rem)] font-light leading-[1.02]">
        {implant ? <>Implant crowns and <em>full-arch bridge repair</em></> : <>A second opinion on <em>your dental work</em></>}
      </h1>
      <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-charcoal-light">{implant ? g.intro : "You’re welcome to bring a treatment plan or ask about work done elsewhere. Start with what has changed, even if you don’t know the name of the procedure."}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-[.85fr_1.15fr] md:gap-10">
        <div role="group" aria-label="What would you like checked?" className="border-t border-divider">
          {choices.map(([item],i)=><button type="button" key={item} onClick={()=>{
              setIndex(i);
              if (window.matchMedia?.("(max-width: 767px)").matches) {
                window.requestAnimationFrame(()=>document.getElementById("review-answer")?.scrollIntoView({block:"nearest"}));
              }
            }}
            aria-pressed={i===index} aria-controls="review-answer"
            className={`flex w-full items-center justify-between gap-3 border-b border-divider px-3 py-4 text-left font-body text-sm sm:text-base ${i===index?"bg-[#e1e6d9] font-medium":"hover:bg-[#f0efe9]"}`}>
            {item}<span aria-hidden>{i===index?"●":"○"}</span></button>)}
        </div>
        <div id="review-answer" className="scroll-mt-24 scroll-mb-24 flex flex-col justify-center bg-navy p-6 text-white md:p-9">
          <div aria-live="polite" aria-atomic="true"><div key={index} className="repair-detail">
            <h2 className="text-balance font-display text-3xl leading-tight text-gold sm:text-4xl">{question}</h2>
            <p className="mt-4 font-body leading-relaxed text-white/90">{detail}</p>
          </div></div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-sm">
            <a href={office.telephone} className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-moss px-4 font-medium text-navy"><Phone size={15}/>Call {office.phone}</a>
            {!(implant && url==="/implant-restoration-hamilton-nj/")&&<Link to={url} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">{label}<ArrowUpRight size={15}/></Link>}
          </div>
        </div>
      </div>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-charcoal-light">Please call for secure record transfer instructions. A routine exam and a paid specialist consultation are separate appointments. Confirm the fee and any imaging charges before booking.</p>
    </section>
    <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 sm:px-10 md:grid-cols-[1.6fr_1fr]">
      <div>{g.questions.map(([q,a])=><article key={q} className="mb-6 border-t border-divider pt-5">
        <h2 className="font-display text-3xl leading-tight">{q}</h2><p className="mt-3 leading-relaxed text-charcoal-light">{a}</p>
      </article>)}</div>
      <aside className="border-t border-brass pt-5"><h2 className="mb-4 font-display text-3xl">See Dr. Akshay Parmar</h2>
        <p className="mb-5 text-sm">Board-certified prosthodontist · Hamilton, NJ</p>
        <ConsultationLink/>
        <Link className="block py-5 text-sm underline underline-offset-4" to="/locations/hamilton/">{office.address}, {office.locality}</Link>
        {g.related.map(([path,name])=><Link key={path} to={"/"+path+"/"} className="flex items-center justify-between border-t border-divider py-4 text-sm">{name}<ArrowUpRight size={16}/></Link>)}
      </aside>
    </section>
    <PageFooter/>
  </main>;
}

