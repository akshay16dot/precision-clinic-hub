import HamiltonVisit from "@/components/HamiltonVisit";
import TreatmentCasePreview from "@/components/TreatmentCasePreview";
import smileBefore from "@/assets/all-on-four-smile-before.webp";
import smileAfter from "@/assets/all-on-four-smile-after.webp";
import ConsultationLink from "@/components/ConsultationLink";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteNavigation from "@/components/SiteNavigation";
import PageHero from "@/components/PageHero";
import PageCTA from "@/components/PageCTA";
import PageFooter from "@/components/PageFooter";
import { usePageSEO } from "@/hooks/usePageSEO";
import TreatmentJourney from "@/components/TreatmentJourney";
import OneRoofCare from "@/components/OneRoofCare";
import { fullArchJourney } from "@/data/treatmentGuides";
import fullArchLeft from "@/assets/full-arch-left.png";
import fullArchLower from "@/assets/full-arch-lower.png";
import fullArchFeature from "@/assets/full-arch-restoration-feature.webp";
import outcome1Before from "@/assets/outcome-1-before.png";
import outcome1After from "@/assets/outcome-1-after.png";
import outcome2Before from "@/assets/outcome-2-before.png";
import outcome2After from "@/assets/outcome-2-after.png";
import outcome3Before from "@/assets/outcome-3-before.png";
import outcome3After from "@/assets/outcome-3-after.png";

const beneficiaries = [
  {
    title: "Extensive Tooth Loss",
    description: "Patients experiencing significant tooth loss requiring comprehensive prosthetic rehabilitation of one or both arches.",
  },
  {
    title: "Failing Dentition",
    description: "Individuals with compromised remaining teeth where extraction and full-arch restoration provides superior long-term outcomes.",
  },
  {
    title: "Functional Instability",
    description: "Cases where existing prosthetics or remaining dentition no longer provide adequate masticatory function or occlusal stability.",
  },
  {
    title: "Advanced Restorative Needs",
    description: "Complex clinical presentations requiring multidisciplinary treatment planning and comprehensive prosthetic rehabilitation.",
  },
];

const treatmentGoals = [
  {
    title: "Functional Restoration",
    description: "Re-establishment of complete masticatory function, phonetics, and oral comfort through implant-supported fixed prosthetics.",
  },
  {
    title: "Structural Stability",
    description: "Biomechanically sound implant positioning and prosthetic design ensuring long-term load distribution and osseous health.",
  },
  {
    title: "Aesthetic Integration",
    description: "Prosthetic design harmonized with facial proportions, soft tissue contours, and natural dental anatomy.",
  },
  {
    title: "Long-Term Predictability",
    description: "Evidence-based protocols and precision engineering designed to maximize the longevity and maintainability of the rehabilitation.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
};

const FullArchImplants = () => {
  usePageSEO({
    title: "All-on-4 & Full-Arch Implants Under One Roof | Hamilton NJ",
    description: "All-on-4 and All-on-X full-arch implants coordinated under one roof by a board-certified prosthodontist, from surgery and same-day provisional teeth through the final bridge and maintenance.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />

      <PageHero
        subtitle="Board-Certified Prosthodontist · Hamilton Township, NJ"
        title="Full-Arch Dental Implants"
        titleItalic="All-on-4 & All-on-X"
        paragraphs={[
          "All-on-4, All-on-6 and All-on-X replace a full row of teeth with a fixed bridge supported by dental implants.",
          "Dr. Akshay Parmar coordinates care with the treating team in Hamilton, from planning through follow-up. Some patients can receive temporary teeth on the day of surgery.",
        ]}
      >
        <ConsultationLink className="mt-6" />
      </PageHero>

      <TreatmentCasePreview
        title="From dentures to fixed All-on-4 teeth"
        photos={[
          { src: smileBefore, alt: "Smile with the original dentures", label: "Before" },
          { src: smileAfter, alt: "Smile with the final All-on-4 teeth", label: "After" },
        ]}
        caption="An existing denture was replaced with fixed implant-supported teeth."
        to="/clinical-cases#all-on-4-from-dentures"
      />

      <div className="px-5 sm:px-6">
        <figure className="mx-auto mb-8 max-w-3xl overflow-hidden rounded-sm border border-divider">
          <img src={fullArchFeature} alt="Front view of an All-on-X implant bridge on a reflective surface" width="1440" height="960" className="aspect-[2/1] w-full bg-black object-cover object-top" />
          <figcaption className="bg-background px-4 py-3 text-sm text-navy">
            <a href="/clinical-cases/#featured-cases" className="underline underline-offset-4">See full-arch treatment cases</a>
          </figcaption>
        </figure>
      </div>

      <OneRoofCare compact />

      {/* Clinical Prosthesis Showcase – Three Column Editorial */}
      <section className="relative py-16 md:py-24 overflow-hidden px-6 md:px-8" style={{ background: 'linear-gradient(180deg, hsl(30 8% 10%) 0%, hsl(28 6% 12%) 50%, hsl(30 8% 10%) 100%)' }}>
        <div className="relative max-w-[90rem] mx-auto px-0">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-0">
            
            {/* Left image – edge anchored */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden md:block mix-blend-lighten"
            >
              <img
                src={fullArchLeft}
                alt="Full arch implant prosthesis showcasing precision craftsmanship"
                className="w-full h-auto object-contain origin-left"
                style={{
                  filter: 'sepia(0.08) saturate(1.05) brightness(0.95) contrast(1.02)',
                  maskImage: 'radial-gradient(ellipse 90% 85% at 50% 50%, black 40%, transparent 75%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at 50% 50%, black 40%, transparent 75%)',
                }}
              />
            </motion.div>

            {/* Center text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-center px-6 md:px-10 lg:px-14 py-8 md:py-0 max-w-lg mx-auto"
            >
              <p className="font-body text-xs tracking-[0.12em] uppercase mb-6" style={{ color: 'hsl(30 6% 50%)' }}>
                Precision Prosthetics
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[0.95]" style={{ color: 'hsl(40 15% 92%)' }}>
                Full Arch Implant
                <br />
                <span className="italic">Rehabilitation</span>
              </h2>
              <p className="font-body text-sm md:text-base font-light leading-relaxed mt-8" style={{ color: 'hsl(30 6% 50%)' }}>
                Restoring function, stability, and aesthetics through precision-engineered implant reconstruction.
              </p>
            </motion.div>

            {/* Right image – edge anchored */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.3 }}
              className="hidden md:block mix-blend-lighten"
            >
              <img
                src={fullArchLower}
                alt="Full arch lower implant prosthesis with natural tissue detail"
                className="w-full h-auto object-contain scale-110 origin-right"
                style={{
                  filter: 'sepia(0.08) saturate(1.05) brightness(0.95) contrast(1.02)',
                  maskImage: 'radial-gradient(ellipse 80% 75% at 45% 50%, black 30%, transparent 70%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 45% 50%, black 30%, transparent 70%)',
                }}
              />
            </motion.div>
          </div>

          {/* Mobile: stacked images */}
          <div className="md:hidden px-6 mt-8 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mix-blend-lighten"
            >
              <img src={fullArchLeft} alt="Upper arch prosthesis" className="w-full h-auto object-contain" style={{ filter: 'sepia(0.08) saturate(1.05) brightness(0.95) contrast(1.02)', maskImage: 'radial-gradient(ellipse 90% 85% at center, black 35%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at center, black 35%, transparent 70%)' }} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mix-blend-lighten"
            >
              <img src={fullArchLower} alt="Lower arch prosthesis" className="w-full h-auto object-contain" style={{ filter: 'sepia(0.08) saturate(1.05) brightness(0.95) contrast(1.02)', maskImage: 'radial-gradient(ellipse 90% 85% at center, black 35%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at center, black 35%, transparent 70%)' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Patient Education – What Is Full Arch */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="max-w-3xl mx-auto text-center mb-14 md:mb-18">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">
              Patient Guide
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-navy mb-8">
              What Is Full Arch Implant Rehabilitation?
            </h2>
            <p className="font-body text-sm md:text-base text-charcoal-light font-light leading-relaxed">
              A fixed bridge replaces all the teeth in an upper or lower jaw. Dental implants hold the bridge in place.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px max-w-4xl mx-auto" style={{ backgroundColor: 'hsl(220 15% 90%)' }}>
            {[
              {
                title: "Who Is This Treatment For?",
                text: "It may suit people with several missing teeth, failing dental work, or loose dentures.",
              },
              {
                title: "How Does It Work?",
                text: "Implants in the jawbone hold the bridge in place. You do not remove it for daily cleaning.",
              },
              {
                title: "What Are the Benefits?",
                text: "Treatment aims to improve chewing, speech, and how your smile looks.",
              },
              {
                title: "Is It Right for Me?",
                text: "An exam helps determine your options based on bone support, gum health, and medical history.",
              },
            ].map((block, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-background p-8 md:p-10"
              >
                <h3 className="font-display text-lg md:text-xl font-medium text-navy mb-3">
                  {block.title}
                </h3>
                <p className="font-body text-sm text-charcoal-light font-light leading-relaxed">
                  {block.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes – Restoration. Stability. Confidence. */}
      <section className="py-24 md:py-36 bg-background px-6 md:px-8">
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-20 md:mb-24">
            <h2 className="font-display text-3xl md:text-5xl font-light text-navy leading-tight">
              Restoration. Stability. <span className="italic">Confidence.</span>
            </h2>
          </motion.div>

          {/* Row 1 – Clinical Transformation */}
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="max-w-5xl mx-auto">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-charcoal-light/90 mb-6">
              Clinical Transformation
            </p>
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1 }} className="max-w-5xl mx-auto grid grid-cols-2 gap-3 md:gap-5 items-stretch mb-16 md:mb-20">
            <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={outcome1Before}
                alt="Pre-treatment smile condition"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 42%',
                  maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                }}
              />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={outcome1After}
                alt="Final rehabilitation outcome"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 42%',
                  maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                }}
              />
            </div>
          </motion.div>

          {/* Row 2 – Second transformation */}
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.15 }} className="max-w-5xl mx-auto grid grid-cols-2 gap-3 md:gap-5 items-stretch mb-16 md:mb-20">
            <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={outcome2Before}
                alt="Pre-treatment smile condition"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 42%',
                  maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                }}
              />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={outcome2After}
                alt="Final rehabilitation outcome"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 42%',
                  maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                }}
              />
            </div>
          </motion.div>

          {/* Row 3 – Precision Rehabilitation */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-5xl mx-auto">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-charcoal-light/90 mb-6">
              Precision Rehabilitation
            </p>
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.25 }} className="max-w-5xl mx-auto grid grid-cols-2 gap-3 md:gap-5 items-stretch">
            <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={outcome3Before}
                alt="Pre-treatment clinical detail"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 38%',
                  maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                }}
              />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={outcome3After}
                alt="Final prosthetic detail"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: '50% 38%',
                  maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 60%, transparent 90%)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who Benefits */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-20">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">
              Clinical Indications
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-navy">
              Who Benefits from Full-Arch Implants
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-divider max-w-4xl mx-auto">
            {beneficiaries.map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-background p-10 md:p-12"
              >
                <h3 className="font-display text-xl md:text-2xl font-medium text-charcoal mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-charcoal-light font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Goals */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-20">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">
              Rehabilitation Outcomes
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-navy">
              Treatment Goals
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-0">
            {treatmentGoals.map((goal, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-b border-divider py-10 md:py-12"
              >
                <h3 className="font-display text-xl md:text-2xl font-medium text-charcoal mb-4">
                  {goal.title}
                </h3>
                <p className="font-body text-sm text-charcoal-light font-light leading-relaxed">
                  {goal.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related reading */}
      <section className="py-14 md:py-20 px-6 md:px-8 bg-background">
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="max-w-2xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-charcoal-light/90 mb-7">
              Before You Decide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5">
              {[
                { to: "/all-on-4-cost-new-jersey", label: "What All-on-4 Costs in NJ" },
                { to: "/all-on-4-vs-all-on-6", label: "All-on-4 vs All-on-6" },
                { to: "/failed-dental-implant-revision", label: "Failed Implant Revision" },
              ].map((l, i) => (
                <Link
                  key={i}
                  to={l.to}
                  className="font-body text-xs tracking-[0.08em] uppercase text-navy/85 hover:text-navy transition-colors duration-300 border-b border-navy/20 hover:border-navy/50 pb-px"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <TreatmentJourney data={fullArchJourney} />

      {/* Editorial – Consultation CTA */}
      <section className="py-28 md:py-40 px-6 md:px-8" style={{ background: 'linear-gradient(180deg, hsl(40 18% 97%) 0%, hsl(40 12% 95%) 100%)' }}>
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 1 }} className="max-w-2xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-charcoal-light/90 mb-6">
              Next Step
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-navy leading-tight mb-10">
              Begin With a Comprehensive <span className="italic">Evaluation</span>
            </h2>
            <div className="space-y-6 mb-12">
              <p className="font-body text-sm md:text-base text-charcoal-light font-light leading-relaxed">
                Full-arch implant rehabilitation begins with a detailed clinical assessment designed to evaluate biological, functional, and structural factors unique to each patient.
              </p>
              <p className="font-body text-sm md:text-base text-charcoal-light font-light leading-relaxed">
                This diagnostic phase allows treatment options to be discussed with clarity, precision, and clinical discretion.
              </p>
            </div>
            <div className="w-12 h-px bg-gold mx-auto mb-8" />
            <p className="font-body text-xs tracking-[0.12em] uppercase text-charcoal-light/90 mb-12">
              Every recommendation is diagnosis-driven.
            </p>
            <ConsultationLink />
          </motion.div>
        </div>
      </section>
      <HamiltonVisit treatment="All-on-X consultations">
        At our Kuser Road office, Dr. Parmar can assess whether fixed full-arch teeth are right for you and explain how bone, bite, and your goals help determine the number of implants.
      </HamiltonVisit>
      <PageFooter />
    </main>
  );
};

export default FullArchImplants;
