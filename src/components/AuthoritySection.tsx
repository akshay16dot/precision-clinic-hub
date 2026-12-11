import { motion } from "framer-motion";
import drParmarCutout from "@/assets/dr-parmar-portrait-cutout.webp";

const reasons = [
  { title: "Trained as a dentist twice", detail: "Qualified in India in 2010, then again in the US, before specialty training. Board-certified prosthodontist and Fellow of the American College of Prosthodontists." },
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
          "hsl(var(--warm-gray))",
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
            <div className="relative aspect-[4/5] w-72 md:w-80 lg:w-96">
              <div aria-hidden="true" className="absolute inset-x-[10%] bottom-0 top-[22%] rounded-t-[999px] bg-navy" />
              <img
                src={drParmarCutout}
                alt="Dr. Akshay Parmar holding a dental implant"
                width="1000"
                height="1243"
                loading="lazy"
                className="relative z-10 h-full w-full object-contain object-bottom"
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
              Why patients choose Meraki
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
