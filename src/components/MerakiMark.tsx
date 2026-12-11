/** Meraki mark: an m of two arches whose last leg becomes an implant. */
const MerakiMark = ({ inverted = false, animate = false, className = "h-10 w-auto" }: { inverted?: boolean; animate?: boolean; className?: string }) => {
  const stem = inverted ? "#F4EEE2" : "#1F3B2D";
  const root = inverted ? "#C9A57A" : "#9C7A4E";
  return (
    <svg viewBox="6 34 116 128" className={`${animate ? "meraki-mark-animate " : ""}${className}`} aria-hidden="true">
      <path d="M20 120V66a21 21 0 0 1 42 0v54M62 66a21 21 0 0 1 42 0v38" stroke={stem} strokeWidth="11" fill="none" />
      <g fill={root}>
        <path d="M93 104 H115 L113 111 H95 Z" />
        <path className="meraki-thread" style={{ animationDelay: "0.35s" }} d="M94.0 117.6 L114.0 115.0 L114.0 119.0 L94.0 121.6 Z"  /><path className="meraki-thread" style={{ animationDelay: "0.44s" }} d="M95.6 125.0 L112.4 122.4 L112.4 126.4 L95.6 129.0 Z"  /><path className="meraki-thread" style={{ animationDelay: "0.53s" }} d="M97.2 132.4 L110.8 129.8 L110.8 133.8 L97.2 136.4 Z"  /><path className="meraki-thread" style={{ animationDelay: "0.62s" }} d="M98.8 139.8 L109.2 137.2 L109.2 141.2 L98.8 143.8 Z"  /><path className="meraki-thread" style={{ animationDelay: "0.71s" }} d="M100.4 147.2 L107.6 144.6 L107.6 148.6 L100.4 151.2 Z"  />
        <path className="meraki-thread" style={{ animationDelay: "0.80s" }} d="M100.5 152 L107.5 150.5 L104 156 Z" />
      </g>
    </svg>
  );
};

export default MerakiMark;
