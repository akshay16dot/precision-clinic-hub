import { motion } from "framer-motion";
import type { ReactNode } from "react";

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
      <img
        src="/ap-implant-mark.svg?v=13"
        alt=""
        aria-hidden="true"
        width="508"
        height="501"
        className="pointer-events-none absolute left-[72%] top-[56%] h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.024] md:left-[76%] md:h-[34rem] md:w-[34rem] md:opacity-[0.02]"
        style={{
          filter:
            "brightness(0) saturate(100%) invert(16%) sepia(18%) saturate(1704%) hue-rotate(178deg) brightness(88%) contrast(91%)",
        }}
      />
      <div className="luxury-container relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-xs tracking-[0.35em] uppercase text-charcoal-light mb-4 md:mb-8"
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
