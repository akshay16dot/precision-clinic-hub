import { motion } from "framer-motion";
import SiteNavigation from "@/components/SiteNavigation";
import PageCTA from "@/components/PageCTA";
import PageFooter from "@/components/PageFooter";
import PracticeAffiliations from "@/components/PracticeAffiliations";
import TestimonialsSection from "@/components/TestimonialsSection";
import drParmar from "@/assets/dr-parmar-color-headshot.jpg";
import { usePageSEO } from "@/hooks/usePageSEO";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

const About = () => {
  usePageSEO({
    title: "Dr. Akshay Parmar | Board-Certified Prosthodontist & Implant Specialist",
    description: "Meet Dr. Akshay Parmar, a board-certified prosthodontist specializing in advanced implant rehabilitation, cosmetic dentistry, full-mouth reconstruction, and complex restorative care. Dedicated to biologically driven, long-term treatment outcomes.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />

      {/* ═══════ EDITORIAL HERO ═══════ */}
      <section className="relative pt-36 md:pt-44 hero-min-h overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 hero-min-h">
          {/* Left: Portrait */}
          <div className="relative lg:col-span-5 min-h-[300px] sm:min-h-[400px] lg:min-h-full">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <img
                src={drParmar}
                alt="Dr. Akshay Parmar, Board-Certified Prosthodontist"
                className="w-full h-full object-contain"
                style={{
                  objectPosition: "center 22%",
                  transform: "scale(0.82)",
                  filter: "contrast(1.03) brightness(0.99) saturate(0.9)",
                  maskImage: "linear-gradient(to right, black 0%, black 93%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to right, black 0%, black 93%, transparent 100%)",
                }}
              />
            </motion.div>
          </div>

          {/* Right: Text */}
          <div className="lg:col-span-7 flex items-center px-8 md:px-12 lg:px-20 xl:px-28 py-14 lg:py-0">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="max-w-lg"
            >
              <p className="font-body text-[10px] tracking-[0.4em] uppercase text-charcoal-light mb-3">
                Board-Certified Prosthodontist
              </p>
              <p className="font-body text-[11px] md:text-xs tracking-[0.12em] text-charcoal-light/55 font-light mb-8">
                Including Maxillofacial &amp; Oncology Reconstruction
              </p>

              <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-light tracking-tight text-navy leading-[0.93] mb-8">
                Meet <span className="italic font-light">Dr. Akshay Parmar</span>
              </h1>

              <div className="w-10 h-px bg-navy mb-8" />

              <p className="font-body text-base text-charcoal-light leading-relaxed mb-8">
                Dr. Parmar is a board-certified prosthodontist who helps patients replace missing teeth, rebuild their bite, and restore their smile. He sees patients as an associate in Hamilton and Jersey City.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/contact"
                  className="inline-block px-9 py-4 bg-navy font-body text-[11px] tracking-[0.25em] uppercase transition-all duration-300 hover:opacity-90"
                  style={{ color: "hsl(40 20% 98%)" }}
                >
                  Schedule a Consultation
                </a>
                <a
                  href="/#services"
                  className="inline-block px-9 py-4 border border-divider text-navy font-body text-[11px] tracking-[0.25em] uppercase transition-all duration-300 hover:border-navy"
                >
                  Explore Treatments
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 border-y border-divider bg-card" aria-label="Professional directories">
        <div className="luxury-container max-w-5xl">
          <h2 className="font-display text-2xl sm:text-3xl font-light text-navy">Professional credentials</h2>
          <p className="font-body text-sm text-charcoal-light mt-3 mb-5">Look up Dr. Akshay Parmar in the official professional directories. For current appointments, use the Hamilton and Jersey City location details on this website.</p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 font-body text-sm text-navy">
            <a href="https://www.gotoapro.org/find-a-prosthodontist/?m=50&amp;l=Parmar" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">American College of Prosthodontists directory</a>
            <a href="https://www.abpros.org/find-abp-certified-prosthodontist/?keyword=Parmar&amp;city=&amp;statelist=&amp;statetext=&amp;country=USA&amp;zip=&amp;ziprange=" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">American Board of Prosthodontics directory</a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-8">
        <div className="luxury-container max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl text-navy mb-5">What Dr. Parmar treats</h2>
          <p className="font-body text-sm md:text-base text-charcoal-light leading-relaxed">
            Dr. Parmar provides single-tooth implant restorations, porcelain veneers, and full-arch rehabilitation.
            He also provides maxillofacial prosthetics for patients affected by cancer or other conditions.
          </p>
        </div>
      </section>

      {/* ═══════ PROFESSIONAL AUTHORITY ═══════ */}
      <section
        className="section-padding px-6 md:px-8"
        style={{ background: "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)" }}
      >
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-charcoal-light mb-6">
              Credentials
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-navy leading-[0.95]">
              Professional Authority &amp;
              <br />
              <span className="italic">Advanced Credentials</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-12">
            <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center">
              <p className="font-display text-xl md:text-2xl font-light text-charcoal tracking-tight mb-5">
                Board-Certified Prosthodontist
              </p>
              <p className="font-body text-sm text-charcoal-light font-light leading-relaxed mb-1.5">
                Fellow of the American College of Prosthodontists (FACP)
              </p>
              <p className="font-body text-sm text-charcoal-light font-light leading-relaxed mb-1.5">
                Fellow of the American Academy of Maxillofacial Prosthetics (FAAMP)
              </p>
            </motion.div>

            <div className="w-10 h-px bg-navy/20 mx-auto" />

            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="text-center">
              <p className="font-display text-xl md:text-2xl font-light text-charcoal tracking-tight mb-2">
                Implant &amp; Full-Arch Rehabilitation Specialist
              </p>
              <p className="font-body text-sm text-charcoal-light font-light">
                Founder, STABLE IMPLANT Protocol™
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ ACADEMIC & INSTITUTIONAL FOUNDATION ═══════ */}
      <section className="section-padding px-6 md:px-8">
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-charcoal-light mb-6">
              Education &amp; Training
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-navy leading-[0.95]">
              Academic &amp; Institutional
              <br />
              <span className="italic">Foundation</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-10">
            {[
              { title: "Gold Medalist", detail: "BDS, India" },
              { title: "Dental Training", detail: "UCSF, USA" },
              { title: "Advanced Prosthodontic Training", detail: "University of Connecticut (UConn), USA" },
              { title: "Fellowship Training", detail: "Maxillofacial Prosthetics & Oncology Rehabilitation, Memorial Sloan Kettering Cancer Center, USA" },
            ].map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="text-center"
              >
                <p className="font-display text-lg md:text-xl font-light text-charcoal tracking-tight">
                  {item.title}
                </p>
                <p className="font-body text-sm text-charcoal-light font-light mt-1.5">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ LEADERSHIP & PROFESSIONAL SERVICE ═══════ */}
      <section
        className="section-padding px-6 md:px-8"
        style={{ background: "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)" }}
      >
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-charcoal-light mb-6">
              Professional Leadership
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-navy leading-[0.95]">
              Leadership &amp;
              <br />
              <span className="italic">Professional Service</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-10">
            {[
              { title: "Board Member", detail: "American College of Prosthodontists Education Foundation (ACPEF)" },
              { title: "Meeting Organizer", detail: "American Academy of Maxillofacial Prosthetics (AAMP)" },
              { title: "International Educator & Lecturer", detail: "USA & India" },
              { title: "Key Opinion Leader (KOL)", detail: "Implant & Dental Lab and Technology Industry" },
            ].map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="text-center"
              >
                <p className="font-display text-lg md:text-xl font-light text-charcoal tracking-tight">
                  {item.title}
                </p>
                <p className="font-body text-sm text-charcoal-light font-light mt-1.5">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ RESEARCH & SCHOLARLY CONTRIBUTION ═══════ */}
      <section className="section-padding px-6 md:px-8">
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center">
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-charcoal-light mb-6">
              Research &amp; Publications
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-navy mb-10">
              Scholarly <span className="italic">Contribution</span>
            </h2>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] max-w-xl mx-auto">
              Dr. Parmar has contributed to multiple research initiatives and scholarly work in implant dentistry, prosthodontics, and complex oral rehabilitation, with a continued focus on biologic stability and long-term treatment predictability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ INNOVATION & TECHNOLOGY ═══════ */}
      <section
        className="section-padding px-6 md:px-8"
        style={{ background: "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)" }}
      >
        <div className="luxury-container max-w-3xl">
          <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="text-center">
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-charcoal-light mb-6">
              Innovation &amp; Technology
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-navy leading-[0.95] mb-10">
              Advancing the Future of
              <br />
              <span className="italic">Digital Dentistry</span>
            </h2>
            <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-[1.85] max-w-xl mx-auto mb-6">
              Dr. Parmar is the founder of Floxient™, a next-generation digital dentistry platform focused on advancing collaborative treatment planning, 3D workflows, and biologically guided implant rehabilitation.
            </p>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-navy/50 font-light">
              Precision-engineered for the future of patient care
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════ PRACTICE & AFFILIATIONS ═══════ */}
      <PracticeAffiliations />

      {/* ═══════ TESTIMONIALS ═══════ */}
      <TestimonialsSection />

      <PageCTA
        title="Schedule a Consultation"
        description="Experience the difference that specialist-level care and meticulous planning can make for your dental health."
      />
      <PageFooter />
    </main>
  );
};

export default About;
