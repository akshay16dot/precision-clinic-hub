import { Link } from "react-router-dom";
import { usePageSEO } from "@/hooks/usePageSEO";
import { ClinicalPage, Section, P, FAQ, PageCTA, RelatedPages } from "@/components/ClinicalPage";
import { practiceLocations } from "@/data/practiceLocations";

const questions = [
  ["One arch or both?", "Does the estimate cover my upper teeth, lower teeth or both? Which teeth might be preserved?"],
  ["Imaging and planning", "Which exams, scans and planning visits are included? What might be billed separately?"],
  ["Surgery and sedation", "Does this plan include extractions, grafting, implants and connectors? If sedation is planned, who provides it and how is it billed?"],
  ["Temporary teeth", "What can I wear during healing? If fixed temporary teeth cannot be fitted on the day of surgery, what is the alternative and what would it cost?"],
  ["The final bridge", "Does the estimate include the final bridge? What material is planned? Are try-ins, adjustments and delivery included?"],
  ["Care after treatment", "Which follow-up visits are included? How are cleanings, repairs and future replacement parts handled?"],
];

export default function AllOnFourCost() {
  const office = practiceLocations[0];
  usePageSEO({
    title:"All-on-4 Cost in New Jersey | Comparing Estimates | Meraki",
    description:"Compare full-arch dental implant estimates in Hamilton, NJ. Ask about surgery, sedation, temporary teeth, the final bridge and ongoing maintenance.",
  });
  return <ClinicalPage eyebrow="Advanced Implants · Hamilton, NJ" title="All-on-4 cost in New Jersey"
    titleItalic="What does the estimate include?"
    standfirst="One arch means one upper or lower row of teeth. Before comparing two estimates, check that they cover the same arch and that both include the final bridge."
    actionLabel="Request a paid consultation">
    <Section alt heading="Six questions to take to your visit">
      <P>Ask for an itemized written plan. The number of implants, additional procedures and choice of bridge can all change what you pay.</P>
      <ol className="divide-y divide-navy/15">
        {questions.map(([name,question],i)=><li key={name} className="flex gap-4 py-6 sm:gap-6">
          <span aria-hidden="true" className="pt-1 font-body text-xs text-brass">0{i+1}</span>
          <div><h3 className="font-display text-2xl leading-tight text-navy">{name}</h3>
            <p className="mt-2 font-body leading-relaxed text-charcoal-light">{question}</p></div>
        </li>)}
      </ol>
      <p className="text-sm leading-relaxed text-charcoal-light">Already have an estimate? <Link className="text-navy underline underline-offset-4" to="/dental-second-opinion-hamilton-nj/">Get a second opinion</Link>. Call for secure record transfer instructions before sending anything.</p>
    </Section>
    <Section heading="Before booking">
      <P>Meraki is a fee-for-service practice. A specialist consultation is a paid appointment. Confirm what it covers, whether imaging or planning is separate and when payment is due.</P>
      <a href={office.telephone} className="inline-flex min-h-12 items-center rounded-sm bg-navy px-5 font-body text-sm text-white">Call {office.phone}</a>
      <FAQ items={[
        {q:"Can I compare a repair with a new bridge?", a:"If you already have an implant bridge, ask whether any parts can be reused. An evaluation can help clarify the options before you decide on replacement."},
        {q:"What if I’m considering financing?", a:"Ask for the total repayment amount, interest rate, term and any fees in writing. Compare that total with the treatment estimate."},
        {q:"How do I check my insurance?", a:"Ask your plan about the specific services on your estimate, annual limits and exclusions. Confirm your expected out-of-pocket cost before committing."}
      ]}/>
    </Section>
    <PageCTA heading="Bring your questions to Dr. Parmar"
      body="Request a paid consultation to review your treatment options. Please confirm the consultation fee and any separate charges when scheduling."
      note="Dr. Akshay Parmar, DDS · Board-certified prosthodontist · Hamilton, New Jersey"/>
    <RelatedPages links={[
      {to:"/all-on-4-vs-all-on-6/",label:"All-on-4 and All-on-6"},
      {to:"/full-arch-implants-new-jersey/",label:"Full-arch treatment"},
      {to:"/implant-restoration-hamilton-nj/",label:"Implant bridge repair"}
    ]}/>
  </ClinicalPage>;
}
