import { Link } from "react-router-dom";
import bridge from "@/assets/allx-bridge-hero.webp";

const CraftBand = () => (
  <figure className="mx-auto w-full max-w-2xl text-center">
    <Link to="/full-arch-implants-new-jersey/" className="block" aria-label="Explore All-on-4 and full-arch treatment"><img
      src={bridge}
      alt="A finished upper All-on-X implant bridge on a reflective black surface"
      width={2400}
      height={1600}
      fetchPriority="high"
      className="block h-auto w-full"
    /></Link>
    <figcaption className="font-body text-xs min-[370px]:text-sm leading-relaxed text-primary-foreground/80">
      <Link to="/full-arch-implants-new-jersey/" className="text-gold underline underline-offset-4">All-on-4 and All-on-X full-arch care</Link>
    </figcaption>
  </figure>
);

export default CraftBand;
