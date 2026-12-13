import { motion } from "framer-motion";
import aampLogo from "@/assets/credentials/aamp-logo.webp";
import abpLogo from "@/assets/credentials/abp-logo.webp";
import acpLogo from "@/assets/credentials/acp-logo.webp";

const schools = ["Memorial Sloan Kettering", "NYU College of Dentistry", "UCSF", "UConn"];

/** Same white tile, same inner margin, for every logo, so the three read as one even set. */
const boards = [
  { name: "American Board of Prosthodontics", short: "ABP", role: "Diplomate", logo: abpLogo },
  { name: "American College of Prosthodontists", short: "ACP", role: "Fellow", logo: acpLogo },
  { name: "American Academy of Maxillofacial Prosthetics", short: "AAMP", role: "Fellow", logo: aampLogo },
];

const CredentialStrip = () => (
  <section aria-label="Training and credentials" className="border-t border-white/10 bg-navy">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="luxury-container grid gap-5 px-6 py-8 md:px-10 md:py-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-x-10 lg:gap-y-8 lg:px-16"
    >
      <p className="text-center font-body text-[11px] uppercase tracking-[0.14em] text-gold lg:text-left">Trained at</p>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-x-8 gap-y-1.5 p-0 lg:justify-start">
        {schools.map((name) => (
          <li key={name} className="text-center font-display text-sm text-primary-foreground/85 md:text-[15px]">{name}</li>
        ))}
      </ul>
      <p className="mt-2 text-center font-body text-[11px] uppercase tracking-[0.14em] text-gold lg:mt-0 lg:text-left">Board certification and fellowships</p>
      <ul className="m-0 mx-auto grid w-full max-w-3xl list-none grid-cols-3 gap-3 p-0 sm:gap-6 lg:mx-0 lg:justify-self-start">
        {boards.map((b) => (
          <li key={b.name} className="flex flex-col items-center gap-2.5 text-center">
            <span className="grid aspect-square w-full max-w-[8.5rem] lg:max-w-[9.5rem] place-items-center rounded-md bg-white p-2.5 sm:p-3">
              <img
                src={b.logo}
                alt={`${b.name} logo`}
                width={384}
                height={384}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-sm leading-snug text-primary-foreground/90 md:text-[15px]">
              <span className="sm:hidden">{b.short}</span>
              <span className="hidden sm:inline">{b.name}</span>
            </span>
            <span className="-mt-1.5 font-body text-[11px] uppercase tracking-[0.12em] text-gold">{b.role}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  </section>
);

export default CredentialStrip;
