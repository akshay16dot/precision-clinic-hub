import { motion } from "framer-motion";

const groups = [
  { label: "Trained at", items: ["Memorial Sloan Kettering", "NYU College of Dentistry", "UCSF", "UConn"] },
  {
    label: "Board certification and fellowships",
    items: ["American Board of Prosthodontics", "American College of Prosthodontists", "American Academy of Maxillofacial Prosthetics"],
  },
];

const CredentialStrip = () => (
  <section aria-label="Training and credentials" className="border-y border-divider bg-warm-gray">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="luxury-container grid gap-5 px-6 py-7 md:grid-cols-[auto_1fr] md:gap-x-8 md:gap-y-4 md:px-10 md:py-8 lg:px-16"
    >
      {groups.map((g) => (
        <div key={g.label} className="contents">
          <p className="text-center font-body text-[11px] uppercase tracking-[0.14em] text-brass md:pt-0.5 md:text-left">{g.label}</p>
          <ul className="-mt-3 m-0 flex list-none flex-wrap justify-center gap-x-6 gap-y-1.5 p-0 md:mt-0 md:justify-start md:gap-x-9">
            {g.items.map((name) => (
              <li key={name} className="text-center font-display text-sm text-charcoal md:text-[15px]">{name}</li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  </section>
);

export default CredentialStrip;
