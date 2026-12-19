import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import imgImplants from "@/assets/implants-card-editorial.jpg";
import imgImmediate from "@/assets/immediate-card-lab.jpg";
import imgFullArch from "@/assets/fullarch-prosthesis.jpg";
import imgVeneers from "@/assets/veneer-case1-after.png";
import imgFullMouth from "@/assets/outcome-1-after.png";
import imgMaxfac from "@/assets/obturator-prosthesis.png";

const coreServices = [
  {
    title: "Advanced Implants",
    description: "Explore immediate placement, full-arch treatment and options for an existing implant.",
    link: "/dental-implants-new-jersey",
    icon: "01",
    img: imgImplants,
  },
  {
    title: "Immediate Implants",
    description: "Learn when implant placement and a temporary tooth may be possible on the same day.",
    link: "/immediate-implant-rehabilitation",
    icon: "02",
    img: imgImmediate,
  },
  {
    title: "All-on-4 / Full-Arch",
    description: "Fixed teeth supported by implants for an entire upper or lower arch, including All-on-X options.",
    link: "/full-arch-implants-new-jersey",
    icon: "03",
    img: imgFullArch,
    alt: "Full-arch implant prosthesis",
  },
  {
    title: "Porcelain Veneers",
    description: "Custom porcelain veneers to change the shape or color of teeth.",
    link: "/veneers-aesthetic-reconstruction",
    icon: "04",
    img: imgVeneers,
    alt: "Smile after porcelain veneer treatment",
  },
  {
    title: "Full-Mouth Reconstruction",
    description: "Rebuild your bite and smile when several teeth are worn, broken, or missing.",
    link: "/full-mouth-reconstruction-new-jersey",
    icon: "05",
    img: imgFullMouth,
  },
  {
    title: "Maxillofacial Prosthetics",
    description: "Oral prostheses, implant reconstruction and facial prostheses.",
    link: "/maxillofacial-rehabilitation",
    icon: "06",
    img: imgMaxfac,
    alt: "Three views of an obturator, a prosthesis that fits inside the mouth",
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="section-padding"
      style={{
        background:
          "hsl(var(--background))",
      }}
    >
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-5">
            Treatments
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-navy mb-4">
            Specialist <span className="italic">Treatments</span>
          </h2>
          <div className="w-12 h-px bg-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 lg:gap-7 max-w-5xl mx-auto">
          {coreServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="h-full"
            >
              <Link
                to={service.link}
                className="flex flex-row md:flex-col h-full border border-divider bg-background hover:bg-card transition-all duration-500 hover:border-navy/20 overflow-hidden"
              >
                <div className="w-[36%] shrink-0 self-center pl-3 sm:w-40 md:relative md:aspect-[16/9] md:w-full md:bg-black md:pl-0">
                  <img
                    src={service.img}
                    alt={service.alt ?? service.title}
                    loading="lazy"
                    className="block h-auto w-full rounded-sm bg-black object-contain md:absolute md:inset-0 md:h-full md:rounded-none"
                  />
                </div>
                <div className="min-w-0 break-words p-3 min-[375px]:p-4 sm:p-5 md:p-8 flex flex-col flex-1">
                  <p className="mb-2 font-body text-xs tracking-[0.12em] uppercase text-brass">
                    {service.icon}
                  </p>
                  <h3 className="font-display text-lg md:text-2xl font-medium text-navy mb-1.5 md:mb-4 group-hover:text-charcoal transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-charcoal-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/smile-design" className="font-body text-sm text-navy underline underline-offset-4">
            Explore smile design
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
