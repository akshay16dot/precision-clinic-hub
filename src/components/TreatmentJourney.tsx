import ReadingDisclosure from "@/components/ReadingDisclosure";
import type { TreatmentGuide } from "@/data/treatmentGuides";

const bodyClass = "font-body text-base leading-relaxed text-charcoal-light";

const TreatmentJourney = ({ data, timelineHeading }: {
  data: TreatmentGuide;
  timelineHeading?: string;
}) => (
  <section aria-label="Patient treatment guide" className="bg-warm-gray px-6 py-12 md:px-8 md:py-16">
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-5 font-display text-3xl text-navy md:text-4xl">What to expect</h2>
      <ReadingDisclosure title={timelineHeading ?? data.timelineTitle ?? "Your healing timeline"}>
        <ol className={`space-y-4 ${bodyClass}`}>
          {data.healingPhases.map((phase) => (
            <li key={phase.label}>
              <strong className="block text-navy">{phase.label}</strong>
              {phase.text}
            </li>
          ))}
        </ol>
      </ReadingDisclosure>
      <ReadingDisclosure title="Healing and recovery">
        <p className={bodyClass}>{data.healingRecoveryIntro}</p>
        <ul className={`list-disc space-y-2 pl-5 ${bodyClass}`}>
          {data.healingRecoveryPoints.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </ReadingDisclosure>
      <ReadingDisclosure title="Day-to-day care">
        {data.practicalGuidance.map((item) => (
          <div key={item.title}>
            <h4 className="font-medium text-navy">{item.title}</h4>
            <p className={bodyClass}>{item.text}</p>
          </div>
        ))}
      </ReadingDisclosure>
      <ReadingDisclosure title="Common questions">
        {data.faqs.map((faq) => (
          <div key={faq.q}>
            <h4 className="font-medium text-navy">{faq.q}</h4>
            <p className={bodyClass}>{faq.a}</p>
          </div>
        ))}
      </ReadingDisclosure>
    </div>
  </section>
);

export default TreatmentJourney;
