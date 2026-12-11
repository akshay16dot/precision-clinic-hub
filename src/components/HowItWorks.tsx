import ConsultationLink from "@/components/ConsultationLink";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "First visit: talk",
    body: "We listen, understand what you want, and help you learn your options. No scans, no pressure.",
  },
  {
    num: "02",
    title: "Second visit: plan",
    body: "3D scans and a CBCT, then your treatment is designed digitally and you book with clear steps and costs.",
  },
  {
    num: "03",
    title: "Treatment",
    body: "Planned, placed and finished by one specialist, with your teeth designed and made in-house.",
  },
];

const HowItWorks = () => {
  return (
    <section
      className="section-padding"
      style={{
        background: "hsl(var(--background))",
      }}
    >
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-5">
            What to Expect
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-navy leading-[1.05]">
            Three steps, <span className="italic">no guesswork</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center md:text-left"
            >
              <p className="font-display text-4xl md:text-5xl font-light text-navy/20 mb-4">
                {step.num}
              </p>
              <h3 className="font-display text-xl md:text-2xl font-medium text-navy mb-3">
                {step.title}
              </h3>
              <p className="font-body text-sm text-charcoal-light font-light leading-relaxed max-w-xs mx-auto md:mx-0">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14 md:mt-16"
        >
          <ConsultationLink />
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
