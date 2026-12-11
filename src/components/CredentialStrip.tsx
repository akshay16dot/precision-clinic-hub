import { motion } from "framer-motion";
import msk from "@/assets/affiliations/msk-logo-white.svg";
import nyu from "@/assets/affiliations/nyu-dentistry-logo-white.svg";
import ucsf from "@/assets/affiliations/ucsf-dentistry-logo-white.svg";

const schools = [
  { name: "Memorial Sloan Kettering Cancer Center", src: msk, h: "h-8 md:h-9" },
  { name: "NYU College of Dentistry", src: nyu, h: "h-[18px] md:h-5" },
  { name: "UCSF School of Dentistry", src: ucsf, h: "h-7 md:h-8" },
];

const boards = ["American Board of Prosthodontics", "American College of Prosthodontists", "American Academy of Maxillofacial Prosthetics"];

const CredentialStrip = () => (
  <section aria-label="Training and credentials" className="border-t border-white/10 bg-navy">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="luxury-container grid gap-5 px-6 py-8 md:grid-cols-[auto_1fr] md:items-center md:gap-x-10 md:gap-y-6 md:px-10 lg:px-16"
    >
      <p className="text-center font-body text-[11px] uppercase tracking-[0.14em] text-gold md:text-left">Trained at</p>
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-9 gap-y-5 p-0 md:justify-start md:gap-x-12">
        {schools.map((s) => (
          <li key={s.name}>
            <img src={s.src} alt={s.name} className={`${s.h} w-auto opacity-85`} loading="lazy" />
          </li>
        ))}
        <li className="font-display text-[15px] leading-tight text-primary-foreground/85">UConn School of<br className="hidden md:block" /> Dental Medicine</li>
      </ul>
      <p className="mt-2 text-center font-body text-[11px] uppercase tracking-[0.14em] text-gold md:mt-0 md:text-left">Board certification and fellowships</p>
      <ul className="-mt-3 m-0 flex list-none flex-wrap justify-center gap-x-8 gap-y-1.5 p-0 md:mt-0 md:justify-start">
        {boards.map((b) => (
          <li key={b} className="text-center font-display text-sm text-primary-foreground/85 md:text-[15px]">{b}</li>
        ))}
      </ul>
    </motion.div>
  </section>
);

export default CredentialStrip;
