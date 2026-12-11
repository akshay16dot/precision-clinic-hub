import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import case1After from "@/assets/case1-after.png";
import case1Before from "@/assets/case1-before.png";
import case2AfterLeft from "@/assets/case2-after-left.png";
import case2BeforeLeft from "@/assets/case2-before-left.png";
import case3After from "@/assets/case3-after.png";
import case3Before from "@/assets/case3-before.png";
import case4After from "@/assets/case4-after.png";
import case4Before from "@/assets/case4-before.png";
import case5After from "@/assets/case5-after.png";
import case5Before from "@/assets/case5-before.png";
import case6After from "@/assets/case6-after.png";
import case6Before from "@/assets/case6-before.png";
import veneer1After from "@/assets/veneer-case1-after.png";
import veneer1Before from "@/assets/veneer-case1-before.png";
import veneer2After from "@/assets/veneer-case2-after.png";
import veneer2Before from "@/assets/veneer-case2-before.png";
import immediate1After from "@/assets/immediate-case1-after.png";
import immediate1Before from "@/assets/immediate-case1-before.png";
import outcome2After from "@/assets/outcome-2-after.png";
import outcome2Before from "@/assets/outcome-2-before.png";
import patientABefore from "@/assets/patientA-before.jpg";
import patientAAfter from "@/assets/patientA-after.jpg";
import patientBBefore from "@/assets/patientB-before.jpg";
import patientBAfter from "@/assets/patientB-after.jpg";
import patientCBeforeFace from "@/assets/patientC-before-face.jpg";
import patientCAfterFace from "@/assets/patientC-after-face.jpg";
import patientDBefore from "@/assets/patientD-before.jpg";
import patientDAfter from "@/assets/patientD-after.jpg";
import patientEBefore from "@/assets/patientE-before.jpg";
import patientEAfter from "@/assets/patientE-after.jpg";
import outcome3After from "@/assets/outcome-3-after.png";
import outcome3Before from "@/assets/outcome-3-before.png";

const featured = {
  after: patientCAfterFace,
  before: patientCBeforeFace,
  title: "Complete Smile Rehabilitation",
  caption: "She stopped smiling for photographs. This is her now.",
};

const cases = [
  { after: patientAAfter, before: patientABefore, title: "Full Upper & Lower Rehabilitation" },
  { after: patientBAfter, before: patientBBefore, title: "Complete Arch Reconstruction" },
  { after: patientDAfter, before: patientDBefore, title: "Complete Upper Restoration" },
  { after: patientEAfter, before: patientEBefore, title: "Failing Dentition, Rebuilt" },
  { after: case1After, before: case1Before, title: "Full Mouth Rehabilitation" },
  { after: case3After, before: case3Before, title: "Full Arch Implants" },
  { after: veneer1After, before: veneer1Before, title: "Porcelain Veneers" },
  { after: case2AfterLeft, before: case2BeforeLeft, title: "Bite Reconstruction" },
  { after: immediate1After, before: immediate1Before, title: "Immediate Implants" },
  { after: case4After, before: case4Before, title: "Failed Implant Correction" },
  { after: veneer2After, before: veneer2Before, title: "Veneers & Smile Design" },
  { after: outcome2After, before: outcome2Before, title: "Complex Restorative Case" },
  { after: case5After, before: case5Before, title: "Overdenture Rehabilitation" },
  { after: outcome3After, before: outcome3Before, title: "Complex Rehabilitation" },
  { after: case6After, before: case6Before, title: "Maxillomandibular Rehab" },
];

/* Before and after side by side, so the change is visible on every device
   without hovering or tapping. Labels sit on light pills, never over a dark
   wash, so the photograph itself stays clear. */
const PairCard = ({ c, i }: { c: (typeof cases)[number]; i: number }) => (
  <motion.figure
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, delay: Math.min(i, 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    className="m-0 flex flex-col gap-3"
  >
    <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-sm border border-divider bg-card">
      {[
        { src: c.before, label: "Before" },
        { src: c.after, label: "After" },
      ].map((img) => (
        <div key={img.label} className="relative aspect-[4/3]">
          <img src={img.src} alt={`${c.title}, ${img.label.toLowerCase()} treatment`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute left-2 top-2 rounded-sm bg-white/90 px-2 py-0.5 font-body text-xs uppercase tracking-[0.08em] text-navy">{img.label}</span>
        </div>
      ))}
    </div>
    <figcaption className="font-body text-sm text-navy">{c.title}</figcaption>
  </motion.figure>
);

const GallerySection = () => {
  return (
    <section
      className="section-padding-lg"
      style={{
        background: "linear-gradient(180deg, hsl(40 15% 97%) 0%, hsl(40 10% 95%) 100%)",
      }}
    >
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16 max-w-2xl mx-auto"
        >
          <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-5 md:mb-6">
            Real Patients · Real Outcomes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-navy mb-5 leading-[1.05]">
            The Before, and <span className="italic">the After</span>
          </h2>
          <p className="font-body text-sm md:text-[15px] text-charcoal-light font-light leading-relaxed max-w-xl mx-auto">
            Where each patient started, and where they are now.
          </p>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </motion.div>

        {/* Featured full-face case */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto mb-5 md:mb-6"
        >
          <div className="grid grid-cols-2 rounded-sm overflow-hidden border border-divider shadow-[0_14px_44px_-18px_hsl(220_20%_15%/0.25)]">
            <div className="relative aspect-[3/4] sm:aspect-[4/4]">
              <img src={featured.before} alt={`${featured.title}, before treatment`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[center_30%]" />
              <span className="absolute top-3 left-3 px-2.5 py-1 font-body text-xs tracking-[0.12em] uppercase rounded-sm bg-black/55 text-white/90">Before</span>
            </div>
            <div className="relative aspect-[3/4] sm:aspect-[4/4]">
              <img src={featured.after} alt={`${featured.title}, after treatment`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[center_30%]" />
              <span className="absolute top-3 left-3 px-2.5 py-1 font-body text-xs tracking-[0.12em] uppercase rounded-sm bg-white/80 text-navy/85 backdrop-blur-sm">After</span>
            </div>
          </div>
          <div className="flex items-baseline justify-between mt-3 px-1">
            <p className="font-body text-xs md:text-[13px] tracking-[0.12em] uppercase text-charcoal">{featured.title}</p>
            <p className="font-body text-[13px] md:text-xs text-charcoal-light/75 italic font-light">{featured.caption}</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {cases.slice(0, 4).map((c, i) => (
            <PairCard key={i} c={c} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 md:mt-14"
        >
          <p className="font-body text-[13px] text-charcoal-light/90 font-light italic mb-5 max-w-md mx-auto leading-relaxed">
            Photographs document actual clinical outcomes. Treatment needs and results vary for each patient.
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <Link
              to="/clinical-cases"
              className="font-body text-xs tracking-[0.12em] uppercase text-navy/85 hover:text-navy transition-colors duration-300 border-b border-navy/15 hover:border-navy/40 pb-px"
            >
              View All Clinical Work
            </Link>
            <a
              href="https://www.instagram.com/dr.akshayparmar/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs tracking-[0.12em] uppercase text-navy/85 hover:text-navy transition-colors duration-300 border-b border-navy/15 hover:border-navy/40 pb-px"
            >
              More Transformations on Instagram →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
