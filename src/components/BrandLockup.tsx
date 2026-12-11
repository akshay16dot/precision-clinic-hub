import MerakiMark from "@/components/MerakiMark";

interface BrandLockupProps {
  inverted?: boolean;
  size?: "header" | "footer";
  className?: string;
}

const BrandLockup = ({ inverted = false, size = "header", className = "" }: BrandLockupProps) => {
  const isFooter = size === "footer";
  const ink = inverted ? "text-[#F4EEE2]" : "text-navy";
  const sub = inverted ? "text-[#C9A57A]" : "text-brass";
  return (
    <span className={`inline-flex max-w-full ${isFooter ? "flex-col items-center gap-4 text-center" : "items-center gap-3"} ${className}`}>
      {isFooter ? <MerakiMark inverted={inverted} className="h-16 w-auto" /> : <MerakiMark inverted={inverted} animate className="hidden h-12 w-auto xl:block" />}
      <span className={`flex min-w-0 flex-col ${isFooter ? "items-center" : "items-start"}`}>
        <span className={`font-display ${isFooter ? "text-3xl" : "text-2xl sm:text-[28px]"} font-medium uppercase leading-none tracking-[0.3em] ${ink}`}>Meraki</span>
        <span className={`mt-1.5 font-body text-[9px] uppercase leading-tight tracking-[0.14em] sm:text-[10px] ${sub}`}>
          Advanced Implant, Aesthetic &amp; Maxillofacial Prosthodontics
        </span>
      </span>
    </span>
  );
};

export default BrandLockup;
