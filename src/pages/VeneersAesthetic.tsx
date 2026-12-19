import PatientVoice from "@/components/PatientVoice";
import HamiltonVisit from "@/components/HamiltonVisit";
import CaseGallery from "@/components/CaseGallery";
import veneersBefore from "@/assets/clinical-portfolio/veneers-crowns-intrinsic-staining-before.webp";
import veneersAfter from "@/assets/clinical-portfolio/veneers-crowns-intrinsic-staining-after.webp";
import ConsultationLink from "@/components/ConsultationLink";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import { usePageSEO } from "@/hooks/usePageSEO";
import TreatmentJourney from "@/components/TreatmentJourney";
import { veneersJourney } from "@/data/treatmentGuides";
import case1Before from "@/assets/veneer-case1-before.png";
import case1After from "@/assets/veneer-case1-after.png";
import case2Before from "@/assets/veneer-case2-before.png";
import case2After from "@/assets/veneer-case2-after.png";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

/* ─── Section helpers ─── */
const SectionLabel = ({ children }: { children: string }) => (
  <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">{children}</p>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-navy leading-[0.95] mb-10">{children}</h2>
);

const VeneersAesthetic = () => {
  usePageSEO({
    title: "Natural Porcelain Veneers & Aesthetic Dentistry | Hamilton NJ",
    description: "Natural porcelain veneers and aesthetic smile reconstruction planned, tested and delivered by a board-certified prosthodontist in one Hamilton office, with function, facial harmony and maintenance considered from the start.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />

      <section className="meraki-arrival mx-auto grid max-w-[1480px] items-center gap-y-6 px-5 py-8 sm:px-10 lg:grid-cols-[1.55fr_1fr] lg:gap-x-[5vw] lg:px-[5vw] lg:py-14">
        <div className="lg:col-start-2 lg:row-start-1 lg:self-end">
          <p className="font-body text-xs tracking-[0.15em] uppercase text-brass">Aesthetic dentistry · Hamilton, NJ</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,4.4vw,4.6rem)] font-light leading-[1.04] text-navy">Porcelain Veneers <em className="block">and Smile Design</em></h1>
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <CaseGallery portrait before={veneersBefore} after={veneersAfter}
            label="Veneers and crowns on the front teeth. Select either photo to enlarge it and switch views. Individual results vary."/>
          <Link className="inline-flex min-h-11 items-center text-sm text-navy underline underline-offset-4" to="/clinical-cases#veneers-crowns-intrinsic-staining">View the full case</Link>
        </div>
        <div className="lg:col-start-2 lg:row-start-2 lg:self-start">
          <p className="max-w-lg font-body text-base leading-relaxed text-charcoal-light">Custom porcelain veneers can change the shape, size or color of teeth. Dr. Parmar, a board-certified prosthodontist, checks your bite and the condition of each tooth before recommending treatment.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ConsultationLink/>
            <a href="#transformations" className="inline-flex min-h-11 items-center text-sm text-navy underline underline-offset-4">See more smiles</a>
            <Link to="/dental-second-opinion-hamilton-nj/" className="inline-flex min-h-11 items-center text-sm text-navy underline underline-offset-4">Have existing veneers checked</Link>
          </div>
        </div>
      </section>

      {/* ═══════ WHAT ARE VENEERS ═══════ */}
      <section className="py-24 md:py-32 px-6 md:px-8" style={{ background: "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)" }}>
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center">
            <SectionLabel>Understanding Treatment</SectionLabel>
            <SectionTitle>What Are <span className="italic">Veneers?</span></SectionTitle>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] mb-10">
              Veneers are ultra-thin custom restorations bonded to the front surface of teeth. They are designed to improve:
            </p>
            <div className="max-w-md mx-auto space-y-3 mb-10">
              {["Tooth shape", "Tooth size", "Color", "Alignment appearance", "Smile symmetry"].map((item, i) => (
                <motion.p key={i} {...fadeUp} transition={{ duration: 0.4, delay: i * 0.05 }} className="font-display text-lg font-light text-charcoal tracking-tight border-b border-divider pb-3">
                  {item}
                </motion.p>
              ))}
            </div>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] max-w-xl mx-auto">
              Veneers cover the front of a tooth. A crown covers more of it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ WHEN RECOMMENDED ═══════ */}
      <section className="py-24 md:py-32 px-6 md:px-8">
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center">
            <SectionLabel>Indications</SectionLabel>
            <SectionTitle>When Are Veneers <span className="italic">Recommended?</span></SectionTitle>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] mb-10">
              Veneers may be appropriate for patients seeking correction of:
            </p>
            <div className="max-w-md mx-auto space-y-3 mb-10">
              {["Discolored teeth", "Chipped or worn teeth", "Uneven tooth shapes", "Minor spacing issues", "Smile asymmetry"].map((item, i) => (
                <motion.p key={i} {...fadeUp} transition={{ duration: 0.4, delay: i * 0.05 }} className="font-display text-lg font-light text-charcoal tracking-tight border-b border-divider pb-3">
                  {item}
                </motion.p>
              ))}
            </div>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] max-w-xl mx-auto">
              Every case is evaluated through facial analysis, bite dynamics, and structural integrity, not just visual appearance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ PROSTHODONTIC APPROACH ═══════ */}
      <section className="py-24 md:py-32 px-6 md:px-8" style={{ background: "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)" }}>
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center">
            <SectionLabel>Specialist Philosophy</SectionLabel>
            <SectionTitle>A Prosthodontic Approach <span className="italic">to Veneers</span></SectionTitle>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] mb-10 max-w-xl mx-auto">
              As a board-certified prosthodontist, Dr. Akshay Parmar approaches veneers differently from traditional cosmetic workflows. Treatment decisions are guided by:
            </p>
            <div className="max-w-sm mx-auto space-y-8">
              {["Bite stability", "Functional longevity", "Tooth preservation", "Tissue harmony", "Long-term predictability"].map((item, i) => (
                <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.07 }} className="text-center">
                  <p className="font-display text-lg md:text-xl font-light text-charcoal tracking-tight">{item}</p>
                </motion.div>
              ))}
            </div>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] mt-12 max-w-xl mx-auto">
              This philosophy ensures veneers are not only aesthetic, but biologically and mechanically stable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ SMILE TRANSFORMATIONS ═══════ */}
      <section id="transformations" className="scroll-mt-20 py-16 md:py-32 px-6 md:px-8" style={{ background: "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)" }}>
        <div className="luxury-container max-w-7xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-16">
            <SectionLabel>Clinical outcomes · Individual results vary</SectionLabel>
            <SectionTitle>Smile <span className="italic">Transformations</span></SectionTitle>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10">
            <motion.div {...fadeUp} transition={{ duration: 0.7 }}>
              <CaseGallery before={case1Before} after={case1After} label="Conservative veneer-based reconstruction designed to improve symmetry, proportion, and smile harmony." />
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.15 }}>
              <CaseGallery before={case2Before} after={case2After} label="Conservative veneer-based reconstruction restoring natural form, alignment, and tissue harmony." />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ WHY PRECISION MATTERS ═══════ */}
      <section className="py-24 md:py-32 px-6 md:px-8">
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center">
            <SectionLabel>Clinical Standard</SectionLabel>
            <SectionTitle>Why Precision <span className="italic">Matters</span></SectionTitle>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] mb-10 max-w-xl mx-auto">
              Veneers influence far more than appearance. Improper planning can affect:
            </p>
            <div className="max-w-sm mx-auto space-y-8 mb-12">
              {["Bite function", "Tooth health", "Longevity", "Structural durability"].map((item, i) => (
                <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.07 }} className="text-center">
                  <p className="font-display text-lg md:text-xl font-light text-charcoal tracking-tight">{item}</p>
                </motion.div>
              ))}
            </div>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] max-w-xl mx-auto">
              Specialist-level evaluation ensures restorations integrate seamlessly with biology, mechanics, and aesthetics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Patient Guide Link */}
      <section className="py-12 md:py-16 px-6 md:px-8 bg-background">
        <div className="luxury-container text-center">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }}>
            <Link
              to="/veneers-aesthetic-reconstruction"
              className="inline-block font-body text-xs tracking-[0.12em] uppercase text-navy border-b border-navy/30 pb-0.5 hover:border-navy transition-colors"
            >
              Learn About the Process
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <TreatmentJourney data={veneersJourney} />

      <PatientVoice id="precision" />
      <HamiltonVisit treatment="Porcelain veneer consultations">
        At our Kuser Road office, Dr. Parmar reviews your bite, tooth structure, and smile goals to help you choose among veneers, bonding, or other options.
      </HamiltonVisit>
      <PageFooter />
    </main>
  );
};

export default VeneersAesthetic;
