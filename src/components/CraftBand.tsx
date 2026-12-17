import { Link } from "react-router-dom";
import bridge from "@/assets/allx-bridge-hero.webp";

const CraftBand = () => (
  <figure className="mx-auto w-full max-w-2xl text-center">
    <img
      src={bridge}
      alt="A finished upper All-on-X implant bridge on a reflective black surface"
      width={2400}
      height={1600}
      fetchPriority="high"
      className="block h-auto w-full"
    />
    <figcaption className="font-body text-xs min-[370px]:text-sm leading-relaxed text-primary-foreground/80">
      <Link to="/full-arch-implants-new-jersey" className="text-gold underline underline-offset-4">All-on-X bridge</Link>
      {", designed and made in-house"}
    </figcaption>
  </figure>
);

export default CraftBand;
