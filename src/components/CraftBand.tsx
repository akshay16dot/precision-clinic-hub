import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import bridge from "@/assets/allx-bridge-hero.webp";

/** Full-bleed showcase of a finished All-on-X bridge on black. */
const CraftBand = () => (
  <section aria-labelledby="craft-heading" className="overflow-hidden bg-[#000]">
    <div className="relative z-10 mx-auto max-w-3xl px-6 pt-16 text-center md:pt-24">
      <p className="font-body text-xs uppercase tracking-[0.16em] text-gold">Designed and made in-house</p>
      <h2 id="craft-heading" className="mt-4 font-display text-3xl font-light leading-tight text-primary-foreground md:text-5xl">
        Full-arch teeth, <span className="italic text-gold">crafted for one face.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-relaxed text-primary-foreground/70 md:text-base">
        Your All-on-X bridge is designed digitally, made in our own lab and fitted by the specialist who placed your implants.
      </p>
    </div>
    <motion.img
      src={bridge}
      alt="A finished upper All-on-X implant bridge, made in-house, on a reflective black surface"
      width={2400}
      height={1600}
      loading="lazy"
      initial={{ opacity: 0, scale: 1.06 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-0 mx-auto mt-2 block w-full max-w-[1500px] md:-mt-10 [mask-image:radial-gradient(ellipse_72%_68%_at_50%_50%,#000_70%,transparent_100%)]"
    />
    <div className="pb-14 text-center md:pb-20">
      <Link to="/full-arch-implants-new-jersey" className="font-body text-xs uppercase tracking-[0.12em] text-primary-foreground/85 underline decoration-primary-foreground/30 underline-offset-[6px] hover:text-primary-foreground">
        Explore All-on-X and full-arch implants
      </Link>
    </div>
  </section>
);

export default CraftBand;
