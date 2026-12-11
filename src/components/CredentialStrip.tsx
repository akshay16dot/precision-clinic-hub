import { motion } from "framer-motion";

const schools = ["Memorial Sloan Kettering", "NYU College of Dentistry", "UCSF", "UConn"];

const boards = ["American Board of Prosthodontics", "American College of Prosthodontists", "American Academy of Maxillofacial Prosthetics"];

const CredentialStrip = () => (
  <section aria-label="Training and credentials" className="border-t border-white/10 bg-navy">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="luxury-container grid gap-5 px-6 py-8 md:grid-cols-[auto_1fr] md:items-center md:gap-x-10 md:gap-y-4 md:px-10 lg:px-16"
    >
      <p className="text-center font-body text-[11px] uppercase tracking-[0.14em] text-gold md:text-left">Trained at</p>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-x-8 gap-y-1.5 p-0 md:justify-start">
        {schools.map((name) => (
          <li key={name} className="text-center font-display text-sm text-primary-foreground/85 md:text-[15px]">{name}</li>
        ))}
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
