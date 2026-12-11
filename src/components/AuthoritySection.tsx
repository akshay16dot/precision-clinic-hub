import { motion } from "framer-motion";
import drParmar from "@/assets/dr-parmar-portrait.png";

const reasons = [
  { title: "Board-certified specialist", detail: "Diplomate of the American Board of Prosthodontics, and a Fellow of the American College of Prosthodontists." },
  { title: "Face and jaw reconstruction", detail: "Fellowship-trained at Memorial Sloan Kettering in prosthetics after cancer and trauma. Fellow, American Academy of Maxillofacial Prosthetics." },
  { title: "One specialist, start to finish", detail: "The same doctor plans your case, places the implants and makes the final teeth. Nothing gets lost between offices." },
  { title: "In-house digital design and fabrication", detail: "Your teeth are scanned, designed and made under one roof, so fit, shape and shade are checked at every step." },
  { title: "Premium implant systems", detail: "Straumann and MegaGen implants. Dr. Parmar is a Key Opinion Leader for MegaGen." },
  { title: "Teaches other dentists", detail: "Creator of the STABLE Protocol for immediate implants, taught in the US and India. Former NYU prosthodontics faculty." },
];

const AuthoritySection = () => {
  return (
    <section
      className="section-padding overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, hsl(40 10% 95%) 0%, hsl(40 12% 93%) 100%)",
      }}
    >
      <div className="luxury-container">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
          {/* Portrait with immersive blend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <img
                src={drParmar}
                alt="Dr. Akshay Parmar, Board-Certified Prosthodontist"
                className="w-72 md:w-80 lg:w-96 object-cover"
                style={{
                  filter: "contrast(1.04) brightness(0.97) saturate(0.7) sepia(0.08)",
                  maskImage:
                    "radial-gradient(ellipse 90% 82% at 50% 35%, black 45%, transparent 85%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 90% 82% at 50% 35%, black 45%, transparent 85%)",
                }}
              />
              {/* Soft shadow beneath for dimensional separation */}
              <div
                className="absolute inset-0 -z-10 scale-105 translate-y-2"
                style={{
                  background:
                    "radial-gradient(ellipse at center 50%, hsl(220 20% 15% / 0.12) 0%, transparent 65%)",
                }}
              />
            </div>
          </motion.div>

          {/* Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-6">
              Why patients choose Dr. Parmar
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-navy mb-2">
              Specialist Care You <span className="italic">Can Trust</span>
            </h2>
            <p className="font-body text-sm text-charcoal-light leading-relaxed mb-6 max-w-md">
              Advanced implant, aesthetic and maxillofacial prosthodontics, focused on results that look natural and hold up over time.
            </p>

            <div className="grid gap-x-8 sm:grid-cols-2">
              {reasons.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="border-t border-divider py-4"
                >
                  <h3 className="font-display text-lg font-normal leading-snug text-navy">{item.title}</h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-charcoal-light">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
