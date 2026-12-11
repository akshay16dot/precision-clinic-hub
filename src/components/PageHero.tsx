import { motion } from "framer-motion";
import type { ReactNode } from "react";
import MerakiMark from "@/components/MerakiMark";

interface PageHeroProps {
  subtitle: string;
  title: string;
  titleItalic: string;
  paragraphs: string[];
  children?: ReactNode;
}

const PageHero = ({ subtitle, title, titleItalic, paragraphs, children }: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden pt-10 pb-10 md:pt-20 md:pb-16 px-6 md:px-8 bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute left-[74%] top-[55%] -translate-x-1/2 -translate-y-1/2 opacity-[0.05] md:left-[78%]">
        <div className="meraki-watermark">
          <MerakiMark className="h-[22rem] w-auto md:h-[34rem]" />
        </div>
      </div>
      <div className="luxury-container relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-4 md:mb-8"
        >
          {subtitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-navy leading-[1.05] mb-5 md:mb-9"
        >
          {title}
          <br />
          <span className="italic font-light">{titleItalic}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          {paragraphs.map((p, i) => (
            <p key={i} className={`font-body text-sm md:text-base text-charcoal-light font-light leading-relaxed ${i < paragraphs.length - 1 ? 'mb-5' : ''}`}>
              {p}
            </p>
          ))}
        </motion.div>
        {children}
      </div>
    </section>
  );
};

export default PageHero;
