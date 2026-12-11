import { motion } from "framer-motion";
import ConsultationLink from "@/components/ConsultationLink";

interface PageCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
};

const PageCTA = ({
  title = "Schedule a Consultation",
  description = "Begin with a comprehensive evaluation to determine the most appropriate treatment pathway for your clinical needs.",
  buttonText,
  buttonLink,
}: PageCTAProps) => {
  return (
    <section className="section-padding-lg bg-navy">
      <div className="luxury-container text-center">
        <motion.div {...fadeUp} transition={{ duration: 1 }}>
          <h2 className="font-display text-4xl md:text-5xl font-light text-primary-foreground mb-6">
            {title}
          </h2>
          <p className="font-body text-sm md:text-base text-primary-foreground/85 font-light max-w-xl mx-auto mb-14">
            {description}
          </p>
          <ConsultationLink onDark label={buttonText} to={buttonLink} />
        </motion.div>
      </div>
    </section>
  );
};

export default PageCTA;
