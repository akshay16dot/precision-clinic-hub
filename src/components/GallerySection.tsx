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

const GallerySection = () => {
  return (
    <section
      className="section-padding-lg"
      style={{
        background: "hsl(var(--warm-gray))",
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
          <div className="grid grid-cols-2 rounded-sm overflow-hidden border border-divider">
            <div className="relative aspect-[3/4] sm:aspect-[4/4]">
              <img src={featured.before} alt={`${featured.title}, before treatment`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[center_30%]" />
              <span className="absolute top-3 left-3 px-2.5 py-1 font-body text-xs tracking-[0.12em] uppercase rounded-sm bg-black/55 text-white/90">Before</span>
            </div>
            <div className="relative aspect-[3/4] sm:aspect-[4/4]">
              <img src={featured.after} alt={`${featured.title}, after treatment`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[center_30%]" />
              <span className="absolute top-3 left-3 px-2.5 py-1 font-body text-xs tracking-[0.12em] uppercase rounded-sm bg-white/80 text-navy/85">After</span>
            </div>
          </div>
          <p className="mt-8 text-center font-display text-3xl italic leading-snug text-navy md:text-[40px]">{featured.caption}</p>
          <p className="mt-3 text-center font-body text-xs uppercase tracking-[0.12em] text-brass">{featured.title}</p>
        </motion.div>


        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 md:mt-14"
        >
          <p className="font-body text-xs text-charcoal-light/90 font-light italic mb-5 max-w-md mx-auto leading-relaxed">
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
