import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import ConsultationLink from "./ConsultationLink";
import { practiceLocations } from "@/data/practiceLocations";
import bridge from "@/assets/full-arch-restoration-feature.webp";
import obturator from "@/assets/obturator-prosthesis.png";
import implantPhoto from "@/assets/implants-card-editorial.jpg";
import immediatePhoto from "@/assets/immediate-card-lab.jpg";

const office = practiceLocations[0];
const eyebrow = "font-body text-xs uppercase tracking-[.16em]";
const route = "inline-flex min-h-11 items-center gap-2 font-body text-sm underline underline-offset-4";
const call = <a className={route} href={office.telephone}><Phone size={15}/>Call {office.phone}</a>;

export function AdvancedIntro() {
  const paths = [
    ["One tooth", "Immediate implant options", "/immediate-implant-rehabilitation/"],
    ["Several worn or broken teeth", "Full-mouth rehabilitation", "/full-mouth-reconstruction-new-jersey/"],
    ["An entire upper or lower arch", "All-on-4 and All-on-X", "/full-arch-implants-new-jersey/"],
    ["A loose or chipped restoration", "Implant crown and bridge repair", "/implant-restoration-hamilton-nj/"],
    ["An implant that needs evaluation", "A second opinion on revision", "/failed-dental-implant-revision/"],
  ];
  return <section className="meraki-arrival mx-auto grid max-w-[1380px] gap-7 px-5 py-9 text-navy sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:py-16">
    <div className="lg:col-start-1 lg:row-start-1">
      <p className={eyebrow+" text-brass"}>Surgery and restoration · Hamilton, NJ</p>
      <h1 className="mt-4 font-display text-[clamp(2.65rem,5vw,5.1rem)] font-light leading-[1.04]">Advanced Implants</h1>
      <p className="mt-5 max-w-xl font-body leading-relaxed text-charcoal-light">Dr. Akshay Parmar, a board-certified prosthodontist, plans how your teeth will look, meet and function before surgery. We perform implant surgery and restore your teeth here in Hamilton. Ask about <Link className="underline underline-offset-4" to="/immediate-implant-rehabilitation/">immediate placement</Link>, when an implant is placed the day a tooth is removed.</p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-light">Nitrous oxide is available on site. Sedation with an anesthesiologist is available by arrangement.</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><ConsultationLink/>{call}</div>
    </div>
    <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
      <h2 className="mb-4 font-display text-3xl">What brings you in?</h2>
      {paths.map(([need,service,to])=><Link key={to} to={to} className="group flex items-center justify-between gap-2 border-t border-divider py-3 font-body">
        <span><span className="block font-medium">{need}</span><span className="text-sm text-charcoal-light">{service}</span></span>
        <ArrowUpRight className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1" size={18}/>
      </Link>)}
    </div>
    <img className="w-full rounded-sm object-contain lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-[660px]" fetchPriority="high" src={implantPhoto} alt="Implant dentistry at Meraki"/>
  </section>
}

const archSteps = [
  ["Planning", "What could I keep?", "We’ll examine the teeth that remain and talk about what could be preserved. If a full arch is appropriate, your anatomy, bite and proposed bridge help guide the number and position of implants.", "Compare All-on-4 and All-on-6", "/all-on-4-vs-all-on-6/"],
  ["Surgery", "Will I have teeth that day?", "Some patients can wear a fixed temporary bridge on the day of surgery. We’ll discuss a backup option before surgery in case the implants need more time to heal.", "How immediate placement works", "/immediate-implant-rehabilitation/"],
  ["Final teeth", "How will the bridge feel?", "When healing allows, Dr. Parmar checks the shape, your speech, bite and access for cleaning as the team plans the final bridge. Ask what the estimate includes for temporary and final teeth.", "Questions about cost", "/all-on-4-cost-new-jersey/"],
  ["Maintenance", "What if my bridge changes?", "Professional maintenance and cleaning at home both matter. If your bridge chips, moves or becomes harder to clean, call the office for an assessment, even if another practice made it.", "Get an existing bridge checked", "/implant-restoration-hamilton-nj/"]
] as const;

export function ArchIntro() {
  const [step,setStep] = useState(0);
  const [,question,answer,label,to] = archSteps[step];
  return <>
    <section className="bg-black text-white">
      <div className="meraki-arrival mx-auto grid max-w-[1440px] items-center gap-5 px-5 py-9 sm:px-10 md:grid-cols-[.95fr_1.05fr] lg:py-16">
        <div>
          <p className={eyebrow+" text-gold"}>Advanced Implants · Hamilton, NJ</p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4.9rem)] font-light leading-[1.04]">Full-arch dental implants <em className="mt-2 block text-gold">All-on-4 &amp; All-on-X</em></h1>
          <p className="mt-5 max-w-lg leading-relaxed text-white/85">A fixed bridge can replace a full row of upper or lower teeth. Dr. Parmar plans the bridge, places the implants and restores your smile here in Hamilton.</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85">Can some teeth be saved? Ask how <Link className="text-gold underline underline-offset-4" to="/full-mouth-reconstruction-new-jersey/">full-mouth rehabilitation</Link> compares with replacing an entire arch.</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85">Nitrous oxide is available on site. Sedation with an anesthesiologist is available by arrangement.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><ConsultationLink/>{call}</div>
          <div className="mt-2 flex flex-wrap gap-x-6">
          <Link className={route+" text-gold"} to="/all-on-4-cost-new-jersey/">Compare full-arch estimates <ArrowUpRight size={16}/></Link>
          <Link className={route+" text-gold"} to="/implant-restoration-hamilton-nj/" state={{fromArchPage:true}}>Already have a bridge that needs attention? <ArrowUpRight size={16}/></Link>
          </div>
        </div>
        <figure>
          <img src={bridge} fetchPriority="high" width="1440" height="960" className="w-full object-contain" alt="Front view of an All-on-X implant bridge on a reflective surface"/>
          <figcaption className="text-center text-sm text-white/80"><a href="/clinical-cases/#featured-cases" className={route}>See full-arch treatment cases <ArrowUpRight size={16}/></a></figcaption>
        </figure>
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-navy sm:px-10 md:grid-cols-[.95fr_1.3fr] lg:gap-16 lg:py-14">
      <div>
        <p className={eyebrow+" mb-4 text-brass"}>From your first visit to long-term care</p>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Stages of full-arch care">
          {archSteps.map(([s],i)=><button key={s} type="button" onClick={()=>setStep(i)} aria-pressed={step===i}
            className={`min-h-12 rounded-sm border border-divider px-2 font-body text-sm ${step===i?"bg-navy text-white":"hover:bg-[#edf0e6]"}`}>{s}</button>)}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true"><div key={step} className="repair-detail">
        <h2 className="font-display text-3xl sm:text-4xl">{question}</h2><p className="mt-3 leading-relaxed text-charcoal-light">{answer}</p>
        <Link className={route+" mt-2"} to={to} state={to==="/implant-restoration-hamilton-nj/" ? {fromArchPage:true} : undefined}>{label}<ArrowUpRight size={16}/></Link>
      </div></div>
    </section>
  </>
}

export function ImmediateIntro() {
  return <section className="meraki-arrival mx-auto max-w-7xl px-5 py-10 text-navy sm:px-10 lg:py-16">
    <p className={eyebrow+" text-brass"}>Advanced Implants · Hamilton, NJ</p>
    <h1 className="mt-4 max-w-5xl text-balance font-display text-[clamp(2.35rem,4.7vw,4.4rem)] font-light leading-[1.07]">Immediate implants <em className="block">Can I leave with a tooth that day?</em></h1>
    <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.1fr_1fr] lg:gap-14">
      <figure><img src={immediatePhoto} width="1600" height="1066" fetchPriority="high" className="w-full rounded-sm" alt="Dental laboratory work for implant treatment"/>
        <figcaption className="flex flex-wrap gap-x-5"><a className={route} href="#same-day-outcomes">See same-day implant cases <ArrowUpRight size={16}/></a>
          <Link className={route} to="/front-tooth-implant-new-jersey/">Front tooth planning <ArrowUpRight size={16}/></Link></figcaption>
      </figure>
      <div>
        <div className="border-t border-divider py-5"><h2 className="font-display text-3xl">01 &nbsp; Placing the implant</h2>
          <p className="mt-3 leading-relaxed text-charcoal-light">Sometimes Dr. Parmar can place an implant when a tooth is removed. The bone, gums and condition of the site help determine the timing.</p></div>
        <div className="border-t border-divider py-5"><h2 className="font-display text-3xl">02 &nbsp; Wearing a temporary tooth</h2>
          <p className="mt-3 leading-relaxed text-charcoal-light">Attaching a temporary tooth that day is a separate decision. It depends in part on implant stability and your bite. Ask what you could wear while the implant heals.</p></div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2"><ConsultationLink/>{call}</div>
      </div>
    </div>
  </section>;
}

export function MaxfacIntro() {
  return <section className="bg-navy text-white">
    <div className="meraki-arrival mx-auto grid max-w-[1370px] items-center gap-8 px-5 py-10 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-16">
      <div>
        <p className={eyebrow+" text-gold"}>Maxillofacial prosthetics · Hamilton, NJ</p>
        <h1 className="mt-5 text-balance font-display text-[clamp(2.3rem,4.6vw,4.5rem)] font-light leading-[1.06]">Care for the mouth, jaw and face <em className="text-gold">after cancer treatment</em></h1>
        <p className="mt-5 max-w-xl leading-relaxed text-white/90">Dr. Parmar works with patients and their care teams before and after surgery, including people recovering from injury. Care can include an obturator for the palate, teeth after jaw reconstruction or a facial prosthesis.</p>
        <p className="mt-4 text-sm text-gold">Fellowship training in maxillofacial prosthetics at Memorial Sloan Kettering.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <ConsultationLink onDark/>
          <Link className={route+" text-gold"} to="/refer-a-patient/">Refer a Patient <ArrowUpRight size={16}/></Link>
        </div>
        <div className="mt-7 border-t border-white/25 pt-5">
          <h2 className="font-display text-3xl">Has the fit changed?</h2>
          <p className="mt-2 max-w-lg leading-relaxed text-white/85">Call for an adjustment or replacement evaluation, including for a prosthesis made elsewhere. If a surgical date is approaching, tell us when you call.</p>
          {call}
        </div>
      </div>
      <figure className="overflow-hidden rounded-sm bg-[#f6f4ef] text-navy">
        <img width="940" height="788" className="mx-auto w-full max-w-[510px] object-contain" src={obturator} fetchPriority="high" alt="Three views of an obturator made to fit the palate"/>
        <figcaption className="px-6 pb-6 pt-4 font-body text-sm leading-relaxed">An obturator helps close an opening in the roof of the mouth. The fit may need to change as the area heals.</figcaption>
      </figure>
    </div>
  </section>;
}

