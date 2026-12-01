import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroPortrait from "@/assets/dr-parmar-hero.jpg";
import fullArchFeature from "@/assets/full-arch-restoration-feature.webp";

const HeroSection = () => {
  return (
    <section className="relative bg-background overflow-hidden">
      {/* ── Mobile: warm portrait band that melts into the page ── */}
      <div className="lg:hidden relative w-full h-[36vh] min-h-[260px] mt-[120px] sm:mt-[130px]">
        <img
          src={heroPortrait}
          alt="Dr. Akshay Parmar, board-certified prosthodontist in Hamilton Township, NJ"
          className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsl(40 20% 98% / 0.0) 55%, hsl(40 20% 98% / 0.65) 82%, hsl(40 20% 98%) 100%)",
          }}
        />
      </div>

      <div className="lg:grid lg:grid-cols-[54%_46%] lg:min-h-screen">
        {/* ── Copy ── */}
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-10 pt-8 pb-16 sm:pb-20 lg:pt-40 lg:pb-24 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-body text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-charcoal-light mb-6 sm:mb-8">
              Board-Certified Prosthodontist · New Jersey
            </p>

            <h1 className="font-display font-light text-navy tracking-tight leading-[1.04] text-[38px] sm:text-[50px] lg:text-[58px] xl:text-[68px] mb-5 sm:mb-6">
              Dr. Akshay{" "}<br />
              <span className="italic">Parmar.</span>
            </h1>

            <p className="font-body text-base text-charcoal-light leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
              Dental implants, veneers, and care for worn or missing teeth.
              See Dr. Parmar in Hamilton or Jersey City, New Jersey.
            </p>

            <div className="flex flex-col items-center lg:items-start gap-5">
              <Link
                to="/contact"
                className="cta-tactile inline-block px-12 py-[18px] bg-navy text-primary-foreground font-body text-[12px] tracking-[0.25em] uppercase font-medium transition-all duration-300 hover:bg-navy/90 shadow-[0_10px_30px_-10px_hsl(220_45%_18%/0.45)] w-full sm:w-auto text-center"
              >
                Choose Your Location
              </Link>

              <Link
                to="/clinical-assessment"
                className="font-body text-sm text-navy underline underline-offset-4"
              >
                Take a 2-minute online assessment
              </Link>
            </div>
            <Link to="/full-arch-implants-new-jersey" className="mt-8 block max-w-xs overflow-hidden rounded-sm border border-divider text-left text-navy hover:border-navy mx-auto lg:mx-0">
              <img src={fullArchFeature} alt="" width="1440" height="960" className="aspect-[2/1] w-full bg-black object-cover object-top" />
              <span className="block px-4 py-3 text-sm font-medium">Explore All-on-4 and full-arch implants</span>
            </Link>
          </motion.div>
        </div>

        {/* ── Desktop: full-height portrait, melting into the ivory field ── */}
        <div className="hidden lg:block relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroPortrait}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
            />
            {/* Blend the photo's left edge into the page field */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, hsl(40 20% 98%) 0%, hsl(40 20% 98% / 0.35) 12%, transparent 30%)",
              }}
            />
            {/* Soften the bottom so the credential strip reads cleanly */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 78%, hsl(40 20% 98% / 0.55) 100%)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
