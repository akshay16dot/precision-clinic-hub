import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone, Plus } from "lucide-react";
import type { CareGuide } from "@/data/hamiltonCare";
import { practiceLocations } from "@/data/practiceLocations";
import SiteNavigation from "./SiteNavigation";
import PageFooter from "./PageFooter";

const office = practiceLocations[0];

function Enamel() {
  return <defs>
    <linearGradient id="enamel" x1="0" x2="1" y1="0.1" y2=".55">
      <stop stopColor="#dbceae"/><stop offset=".28" stopColor="#fffef8"/>
      <stop offset=".66" stopColor="#f6f2e7"/><stop offset="1" stopColor="#b7b39e"/>
    </linearGradient>
    <linearGradient id="porcelain" x2="0" y2="1">
      <stop stopColor="#fff"/><stop offset=".65" stopColor="#e8e7da"/><stop offset="1" stopColor="#c2ceca"/>
    </linearGradient>
    <linearGradient id="shade" x2="0" y2="1">
      <stop stopColor="#426052"/><stop offset="1" stopColor="#193528"/>
    </linearGradient>
  </defs>
}

function Filling({repaired}:{repaired:boolean}) {
  return <svg className="mx-auto w-full max-w-[520px]" viewBox="0 0 460 320" role="img"
    aria-label={repaired?"Illustration of composite filling a chipped corner":"Illustration of a chipped front tooth"}>
    <Enamel/>
    <circle cx="220" cy="154" r="141" fill="#dcded1"/>
    <circle cx="220" cy="154" r="130" fill="none" stroke="white" opacity=".65"/>
    <ellipse cx="219" cy="289" rx="73" ry="5" fill="#223932" opacity=".07"/>
    <path d="M155 90 Q166 52 217 51 Q271 53 283 85 C302 118 308 168 301 204 L267 200 L265 218 L241 240 Q149 248 141 233 C130 214 135 129 155 90Z" fill="url(#enamel)" stroke="#b7b59f"/>
    <path d="M154 208 Q146 127 178 87 Q157 142 166 215Z" fill="white" opacity=".7"/>
    <path key={String(repaired)} className="repair-detail" d="M301 204 L267 200 L265 218 L241 240 Q292 239 297 231Z" stroke="#876137" strokeWidth="1.5"
      strokeDasharray={repaired?"0":"4 4"} fill={repaired?"#f7e6ba":"none"}/>
    <path d="M283 218 L335 168 H441" fill="none" stroke="#876137"/>
    <circle cx="283" cy="218" r="3.5" fill="#876137"/>
    <text x="386" y="156" textAnchor="middle" fill="#244234" fontSize="16">{repaired?"Composite":"Chip"}</text>
  </svg>
}

function CrownDiagram({bridge}:{bridge:boolean}) {
  const positions = bridge ? [86,310] : [198];
  return <svg viewBox="0 0 500 290" className="w-full max-w-[540px]" role="img"
    aria-label={bridge?"Three connected units over two prepared teeth, with a replacement tooth in the gap":"A single crown above a prepared tooth"}>
    <Enamel/>
    <circle cx="250" cy="144" r="139" fill="url(#shade)"/>
    <g key={String(bridge)} className="repair-detail">
      {positions.map(x=><g key={x} transform={`translate(${x} 0)`}>
        <path d="M16 198L23 149Q28 137 51 140Q78 138 80 148L88 198Q86 220 76 234Q66 263 57 229Q52 217 45 232Q26 263 16 198" fill="url(#enamel)"/>
        <path d="M52 96V130" stroke="#d9bf97" strokeWidth="2" strokeDasharray="4 4"/>
        <path d="M47 124L52 130L57 124" fill="none" stroke="#d9bf97" strokeWidth="2"/>
      </g>)}
      <path d="M26 205Q80 185 137 199Q196 190 250 203Q311 190 363 199Q410 189 474 205L463 246Q245 278 37 246Z" fill="#b37972" opacity=".94"/>
      <path d="M26 205Q80 185 137 199Q196 190 250 203Q311 190 363 199Q410 189 474 205" fill="none" stroke="#e0ada0" strokeWidth="4"/>
      {bridge&&<rect x="161" y="47" width="178" height="34" rx="10" fill="#dcd9c8"/>}
      {(bridge?[86,198,310]:positions).map(x=><g key={x} transform={`translate(${x} 0)`}>
        <path d="M12 93C4 60 -10 24 21 21Q34 18 52 27Q69 17 83 21C113 25 101 62 92 93Q47 103 12 93" fill="url(#porcelain)" stroke="#c7c8b9"/>
        <path d="M14 48Q14 23 36 31" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/>
        {(!bridge||x!==198)&&<ellipse cx="52" cy="93" rx="39" ry="7" fill="#b0a990" stroke="#f7f4eb" strokeWidth="3"/>}
      </g>)}
      {bridge && <g fill="#edd6ad" stroke="#edd6ad"><path d="M250 103V133" strokeWidth="1.5"/><text x="250" y="152" textAnchor="middle" stroke="none" fontSize="17">Replacement</text><text x="250" y="169" textAnchor="middle" stroke="none" fontSize="17">tooth</text></g>}
    </g>
  </svg>
}

export default function RestorativeCare({guide:g, filling}:{guide:CareGuide; filling:boolean}) {
  const [second, setSecond] = useState(false);
  const choice = filling ? ["Chipped edge","With composite"] : ["One crown","A bridge"];
  const switches = <div role="group" aria-label={filling?"Explore a repair":"Compare restorations"}
    className="inline-flex rounded-full border border-divider bg-background p-1 text-sm text-navy">
    {choice.map((label,i)=><button key={label} type="button" aria-pressed={second===!!i} onClick={()=>setSecond(!!i)}
      className={`min-h-11 rounded-full px-4 transition-colors sm:px-6 ${second===!!i?"bg-navy text-white":""}`}>{label}</button>)}
  </div>;
  const title = <>
    <p className={`font-body text-xs uppercase tracking-[.16em] ${filling?"text-brass":"text-gold"}`}>Restorative dentistry · Hamilton, NJ</p>
    <h1 className="my-5 font-display text-[clamp(2.5rem,5.3vw,5rem)] font-light leading-[1.02]">{g.heading} <em className={filling?"block":"text-gold"}>{g.accent}</em></h1>
  </>;
  const phone = <a className={`inline-flex min-h-12 items-center gap-2 rounded-sm px-5 font-body text-sm font-medium ${filling?"bg-navy text-white":"bg-moss text-navy"}`} href={office.telephone}><Phone size={16}/>Call {office.phone}</a>;
  return <main className="bg-background text-navy">
    <SiteNavigation/>
    {filling ? <section className="meraki-arrival mx-auto grid max-w-7xl items-center gap-7 px-5 py-10 sm:px-10 md:grid-cols-[.9fr_1.1fr] lg:py-16">
      <div>{title}<p className="mb-6 max-w-md font-body text-lg leading-relaxed text-charcoal-light">{g.intro}</p>{phone}</div>
      <figure className="rounded-sm bg-[#ebede5] px-2 pb-6 pt-3 text-center font-body">
        <Filling repaired={second}/>{switches}
        <figcaption aria-live="polite" className="mx-auto mt-4 max-w-sm px-2 text-sm leading-relaxed">{second?"Illustration · The tinted area shows where tooth-colored resin can rebuild the corner.":"Illustration · The dotted line traces the missing corner of a front tooth."}</figcaption>
      </figure>
    </section> : <section className="bg-navy text-white">
      <div className="meraki-arrival mx-auto max-w-6xl px-5 pb-10 pt-9 sm:px-10 md:pt-14">
        <div className="text-center">{title}</div>
        <div className="grid items-center gap-6 border-t border-white/20 pt-6 md:grid-cols-[1.25fr_1fr] md:gap-14">
          <figure className="flex flex-col items-center gap-3"><CrownDiagram bridge={second}/>{switches}
            <figcaption className="text-sm text-white/75">Illustration · Pieces shown apart for clarity</figcaption>
          </figure>
          <div className="max-w-md">
            <div aria-live="polite">
              <h2 className="font-display text-3xl text-gold sm:text-4xl">{second?"Filling a gap":"Covering one tooth"}</h2>
              <p className="mt-3 font-body leading-relaxed text-white/90">{second?"In this example, crowns on the two neighboring teeth support a replacement tooth between them.":"A crown fits over the part of a tooth that remains. The illustration shows how the two pieces fit together."}</p>
            </div>
            <p className="my-5 font-body leading-relaxed text-white/80">A broken tooth and a missing tooth call for different conversations. At your exam, we’ll look at what can be preserved and how the area handles your bite.</p>
            {phone}
          </div>
        </div>
      </div>
    </section>}
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-10 lg:py-16">
      {filling?<div className="grid gap-8 md:grid-cols-3">{g.questions.map(([q,a],i)=><article key={q} className="border-t border-divider pt-5">
        <span className="font-body text-xs text-brass">0{i+1}</span><h2 className="mb-3 mt-4 font-display text-3xl leading-tight">{q}</h2>
        <p className="font-body leading-relaxed text-charcoal-light">{a}</p></article>)}</div>:
      <div className="grid gap-6 md:grid-cols-[1fr_2fr]"><h2 className="font-display text-4xl">Before you decide</h2>
        <div>{g.questions.map(([q,a],i)=><details className="group border-b border-divider pb-4" key={q} open={i===0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 pt-4 font-display text-2xl"><span>{q}</span><Plus className="shrink-0 transition-transform group-open:rotate-45" size={18}/></summary>
          <p className="mt-3 max-w-xl font-body leading-relaxed text-charcoal-light">{a}</p></details>)}</div>
      </div>}
      <div className="mt-14 grid gap-8 border-t border-brass pt-8 font-body md:grid-cols-[1.5fr_1fr]">
        <div><h2 className="font-display text-3xl">Start with a dental exam</h2>
          <p className="my-4 max-w-lg leading-relaxed">Call to confirm the exam fee and any separate imaging charges. A specialist consultation is a separate paid appointment.</p>
          <p className="text-sm">Dr. Akshay Parmar, DDS · Board-certified prosthodontist</p>
          <Link className="inline-block py-3 text-sm underline underline-offset-4" to="/locations/hamilton/">{office.address}, {office.locality}</Link>
          <div>{phone}</div>
        </div>
        <nav aria-label="Related care">{[["contact","Compare appointments"],...g.related].map(([url,label])=>
          <Link key={url} className="flex items-center justify-between border-b border-divider py-4 hover:underline" to={"/"+url+"/"}>{label}<ArrowUpRight size={17}/></Link>)}</nav>
      </div>
    </section>
    <PageFooter/>
  </main>
}
