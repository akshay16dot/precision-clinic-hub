import PatientVoice from "@/components/PatientVoice";
import TreatmentCasePreview from "@/components/TreatmentCasePreview";
import overdenture from "@/assets/fibula-overdenture-detail.webp";
import ConsultationLink from "@/components/ConsultationLink";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteNavigation from "@/components/SiteNavigation";
import PageCTA from "@/components/PageCTA";
import PageFooter from "@/components/PageFooter";
import { usePageSEO } from "@/hooks/usePageSEO";
import TreatmentJourney from "@/components/TreatmentJourney";
import { maxillofacialJourney } from "@/data/treatmentGuides";
import drParmarMSK from "@/assets/dr-parmar-msk.png";
import obturatorProsthesis from "@/assets/obturator-prosthesis.png";
import obturatorProsthesis2 from "@/assets/obturator-prosthesis-2.png";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
};

const specialties = [
  {
    title: "Intraoral prostheses",
    description: "An obturator fits inside the mouth to close an opening in the roof of the mouth. It can help with speech and swallowing after surgery.",
  },
  {
    title: "Implant reconstruction",
    description: "After jaw surgery, implants can support replacement teeth. Dr. Parmar and your surgeon assess whether your reconstructed jaw can support fixed or removable teeth.",
  },
  {
    title: "Facial prostheses",
    description: "A custom ear, nose or orbital prosthesis replaces a missing facial feature after cancer treatment or injury. Each is shaped and tinted to match your features.",
  },
  {
    title: "Cleft palate and related care",
    description: "For people born with a cleft palate or other facial differences, Dr. Parmar coordinates prosthetic care with the rest of the treatment team.",
  },
];

const approach = [
  {
    title: "Multidisciplinary Coordination",
    description: "Close collaboration with surgical oncologists, radiation oncologists, speech pathologists, and other specialists to ensure comprehensive, well-timed rehabilitation.",
  },
  {
    title: "Patient-Centered Planning",
    description: "Every rehabilitation plan is developed with deep respect for the patient's emotional journey, personal goals, and quality-of-life priorities.",
  },
  {
    title: "Precision Prosthetic Design",
    description: "Advanced materials and digital workflows ensure prosthetic outcomes that are functionally sound, aesthetically refined, and personally meaningful.",
  },
];

const MaxillofacialRehabilitation = () => {
  usePageSEO({
    title: "Maxillofacial Prosthodontics & Complex Rehabilitation | Prosthodontist NJ",
    description: "Specialized prosthetic rehabilitation for patients requiring maxillofacial, post-surgical, and complex restorative care, provided by a board-certified prosthodontist serving Hamilton Township NJ and surrounding areas.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation dark />

      {/* ═══════ CINEMATIC HERO ═══════ */}
      <section
        className="relative hero-min-h maxfac-opening hero-navy-fallback overflow-hidden"
        style={{
          background: "linear-gradient(160deg, hsl(220 20% 7%) 0%, hsl(220 18% 10%) 40%, hsl(220 15% 12%) 70%, hsl(220 20% 8%) 100%)",
        }}
      >
        {/* Mobile background portrait (visible only on small screens) */}
        <div className="absolute inset-0 lg:hidden">
          <img
            src={drParmarMSK}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
            style={{
              filter: "brightness(0.7) contrast(1.05) saturate(0.15)",
            }}
          />
          <div className="absolute inset-0 hero-dark-overlay" />
        </div>

        {/* Split imagery (desktop only) */}
        <div className="absolute inset-0 hidden lg:grid grid-cols-2">
          {/* Left: Portrait */}
          <div className="relative">
            <img
              src={drParmarMSK}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={{
                filter: "brightness(0.4) contrast(1.1) saturate(0.15) sepia(0.08)",
                maskImage: "linear-gradient(to right, transparent 0%, black 15%, black 70%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)",
                maskComposite: "intersect",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%, black 70%, transparent 100%)",
              }}
            />
          </div>

          {/* Right: Obturator prosthesis */}
          <div className="relative flex items-center justify-center">
            <img
              src={obturatorProsthesis}
              alt=""
              aria-hidden="true"
              className="w-[75%] max-w-md object-contain"
              style={{
                filter: "brightness(0.85) contrast(1.1) saturate(0.35) sepia(0.05)",
                maskImage: "radial-gradient(ellipse 85% 85% at center, black 40%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 85% 85% at center, black 40%, transparent 100%)",
                mixBlendMode: "lighten",
              }}
            />
          </div>
        </div>

        {/* Dark overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, hsl(220 20% 7% / 0.3) 0%, hsl(220 20% 7% / 0.65) 50%, hsl(220 20% 7% / 0.95) 100%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 hero-min-h maxfac-opening flex flex-col justify-end px-6 md:px-12 lg:px-24 pt-8 pb-10 xl:pt-12 xl:pb-24">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-body text-xs md:text-xs tracking-[0.12em] uppercase mb-8"
              style={{ color: "hsl(40 15% 90% / 0.85)" }}
            >
              Board-Certified Prosthodontist · Fellow, AAMP
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.06] mb-6"
              style={{ color: "hsl(40 15% 92%)" }}
            >
              Maxillofacial &amp; Oncology
              <br />
              <span className="italic font-light">Rehabilitation</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-display text-lg md:text-xl font-light leading-relaxed xl:mb-12 max-w-2xl"
              style={{ color: "hsl(40 15% 90% / 0.9)" }}
            >
              Intraoral prostheses, implant reconstruction and facial prostheses after cancer treatment, surgery or injury.
            </motion.p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <ConsultationLink onDark className="max-xl:hidden" />
              <Link className="inline-flex min-h-12 items-center font-body text-sm text-gold underline underline-offset-4" to="/refer-a-patient/">Refer a Patient</Link>
            </div>
          </div>
        </div>
      </section>

      <TreatmentCasePreview
        title="Removable teeth after lower jaw reconstruction"
        photos={[
          { src: overdenture, alt: "Underside of the removable lower-jaw implant overdenture", label: "Implant overdenture" },
        ]}
        caption="After lower jaw reconstruction, this patient needed a way to hold removable teeth in place. See how the denture connects to the implants in the video."
        to="/clinical-cases#lower-jaw-resection-overdenture"
      />

      {/* ═══════ TREATMENT EXPLANATION ═══════ */}
      <section
        className="py-28 md:py-36 px-6 md:px-8"
        style={{ background: "linear-gradient(180deg, hsl(40 15% 97%) 0%, hsl(40 12% 95%) 100%)" }}
      >
        <div className="max-w-2xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 1 }}>
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-8 text-center">
              Understanding Rehabilitation
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-navy text-center mb-14 leading-[0.95]">
              What maxillofacial care can help with
            </h2>
            <div className="w-12 h-px bg-navy mx-auto mb-14" />

            <div className="space-y-6">
              <p className="font-body text-sm md:text-base text-charcoal-light font-light leading-relaxed">
                A change in your palate or jaw can make it hard to eat, speak or swallow. Dr. Parmar works with your surgical team to plan care around the activities you want to regain.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ SPECIALIST AUTHORITY ═══════ */}
      <section
        className="relative py-28 md:py-36 px-6 md:px-8 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(220 18% 9%) 0%, hsl(220 15% 11%) 100%)" }}
      >
        {/* Background prosthesis image, mobile/tablet only */}
        <div className="absolute inset-0 lg:hidden">
          <img
            src={obturatorProsthesis2}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-contain object-center"
            style={{
              filter: "brightness(0.4) contrast(1.1) saturate(0.3)",
              mixBlendMode: "lighten",
              opacity: 0.65,
            }}
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 1 }}>
            <p
              className="font-body text-xs tracking-[0.12em] uppercase mb-8 text-center"
              style={{ color: "hsl(40 15% 90% / 0.35)" }}
            >
              Fellowship-Trained Expertise
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-light text-center mb-14 leading-[0.95]"
              style={{ color: "hsl(40 15% 92%)" }}
            >
              Specialist Authority
            </h2>
            <div className="w-12 h-px mx-auto mb-14" style={{ backgroundColor: "hsl(40 15% 90% / 0.2)" }} />

            <div className="space-y-6">
              <p className="font-body text-sm md:text-base font-light leading-relaxed" style={{ color: "hsl(40 15% 90% / 0.55)" }}>
                This care is directed by fellowship-trained expertise in maxillofacial prosthetics and complex oral rehabilitation.
              </p>
              <p className="font-body text-sm md:text-base font-light leading-relaxed" style={{ color: "hsl(40 15% 90% / 0.55)" }}>
                Clinical training includes advanced fellowship experience at Memorial Sloan Kettering Cancer Center, working closely with surgeons, oncologists, and multidisciplinary medical teams.
              </p>
              <p
                className="font-display text-lg md:text-xl font-light leading-relaxed mt-10"
                style={{ color: "hsl(40 15% 90% / 0.75)" }}
              >
                Fellow of the American Academy of Maxillofacial Prosthetics (FAAMP)
              </p>
              <p className="font-body text-sm md:text-base font-light leading-relaxed" style={{ color: "hsl(40 15% 90% / 0.55)" }}>
                Treatment scope includes rehabilitation using precision prosthetic designs, implant-supported restorations, and biologically guided restorative strategies.
              </p>
            </div>


            <p
              className="font-body text-xs tracking-[0.12em] uppercase mt-16 text-center"
              style={{ color: "hsl(40 15% 90% / 0.2)" }}
            >
              Patients referred by hospitals, specialists, and surgeons throughout New Jersey and neighboring states
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ COLLABORATIVE CARE ═══════ */}
      <section
        className="py-28 md:py-36 px-6 md:px-8"
        style={{ background: "linear-gradient(180deg, hsl(220 18% 9%) 0%, hsl(220 15% 12%) 100%)" }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div {...fadeUp} transition={{ duration: 1 }}>
            <p
              className="font-body text-xs tracking-[0.12em] uppercase mb-8"
              style={{ color: "hsl(40 15% 90% / 0.35)" }}
            >
              Coordinated Rehabilitation
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-light mb-14 leading-[0.95]"
              style={{ color: "hsl(40 15% 92%)" }}
            >
              Your Clinical Partner
            </h2>
            <div className="w-12 h-px mx-auto mb-14" style={{ backgroundColor: "hsl(40 15% 90% / 0.2)" }} />

            <p className="font-body text-sm md:text-base font-light leading-relaxed mb-6" style={{ color: "hsl(40 15% 90% / 0.55)" }}>
              We work closely with your restorative dentist and medical team to ensure continuity of care and long-term stability.
            </p>
            <p className="font-body text-sm md:text-base font-light leading-relaxed mb-6" style={{ color: "hsl(40 15% 90% / 0.55)" }}>
              This role functions as both specialist and clinical partner, guiding design, function, maintenance, and outcomes.
            </p>
            <p
              className="font-display text-lg md:text-xl font-light leading-relaxed mt-10"
              style={{ color: "hsl(40 15% 90% / 0.7)" }}
            >
              Think of this as expert-directed rehabilitation, supported by a coordinated care team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ AREAS OF EXPERTISE ═══════ */}
      <section className="section-padding" style={{ background: "linear-gradient(180deg, hsl(40 15% 97%) 0%, hsl(40 12% 95%) 100%)" }}>
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-20">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">
              Specialized Care
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-navy">
              Areas of Expertise
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px max-w-4xl mx-auto" style={{ backgroundColor: "hsl(220 15% 90%)" }}>
            {specialties.map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-10 md:p-12"
                style={{ backgroundColor: "hsl(40 15% 97%)" }}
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

      {/* ═══════ APPROACH ═══════ */}
      <section className="section-padding" style={{ background: "linear-gradient(180deg, hsl(40 12% 95%) 0%, hsl(40 15% 97%) 100%)" }}>
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-20">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">
              Clinical Standards
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-navy">
              Our Approach
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-0">
            {approach.map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-b border-divider py-10 md:py-12"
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

      {/* Prosthesis types */}
      <section className="py-14 md:py-20 px-6 md:px-8 bg-background">
        <div className="luxury-container">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="max-w-2xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-charcoal-light/90 mb-7">
              Prostheses and treatment options
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5">
              {[
                { to: "/clinical-cases/#lower-jaw-resection-overdenture", label: "Implants after jaw surgery" },
                { to: "/nasal-prosthesis", label: "Nasal Prosthesis" },
                { to: "/auricular-prosthesis", label: "Auricular Prosthesis" },
                { to: "/orbital-prosthesis", label: "Orbital Prosthesis" },
                { to: "/facial-prosthesis-insurance-coverage", label: "Insurance Coverage" },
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
            <a href="/clinical-cases/#implant-retained-ear" className="mt-7 inline-block text-sm text-navy underline underline-offset-4">
              See how a custom silicone ear attaches to implants
            </a>
          </motion.div>
        </div>
      </section>

      {/* Legacy guide link, kept hidden from layout but harmless */}
      <section className="hidden">
        <div className="luxury-container text-center">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }}>
            <Link
              to="/maxillofacial-rehabilitation"
              className="inline-block font-body text-xs tracking-[0.12em] uppercase text-navy border-b border-navy/30 pb-0.5 hover:border-navy transition-colors"
            >
              Learn About the Process
            </Link>
          </motion.div>
        </div>
      </section>

      <TreatmentJourney data={maxillofacialJourney} />

      <PatientVoice id="attentive" />
      <PageCTA
        title="Begin the Conversation"
        description="If you or a loved one requires maxillofacial or oncologic rehabilitation, we welcome the opportunity to discuss how we can help. Every recommendation is diagnosis-driven."
      />
      <PageFooter />
    </main>
  );
};

export default MaxillofacialRehabilitation;
