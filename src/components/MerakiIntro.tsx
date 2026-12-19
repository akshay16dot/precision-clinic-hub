import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Brief Meraki curtain: the m draws itself, the implant settles, then it lifts.
 * About 1.3s on first load and 0.7s between pages. Pure CSS timing, so it always clears,
 * even before scripts run. Skipped entirely for people who reduce motion.
 */
const MerakiIntro = () => {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  const [shown, setShown] = useState<{ key: string; quick: boolean } | null>(null);

  useLayoutEffect(() => {
    const quick = previous.current !== pathname;
    previous.current = pathname;
    if (hash || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(null);
      return;
    }
    setShown({ key: pathname, quick });
    const t = window.setTimeout(() => setShown(null), quick ? 760 : 1350);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  if (!shown) return null;
  return (
    <div key={shown.key} aria-hidden="true" className={`meraki-intro${shown.quick ? " meraki-intro--quick" : ""}`}>
      <div className="meraki-intro__inner">
        <svg viewBox="6 34 116 128" className="h-20 w-auto sm:h-24">
          <path pathLength={1} className="meraki-intro__m" d="M20 120V66a21 21 0 0 1 42 0v54M62 66a21 21 0 0 1 42 0v38" stroke="#F4EEE2" strokeWidth="11" fill="none" />
          <g fill="#C9A57A" className="meraki-intro__implant">
            <path d="M93 104 H115 L113 111 H95 Z" />
            <path d="M94.0 117.6 L114.0 115.0 L114.0 119.0 L94.0 121.6 Z" />
            <path d="M95.6 125.0 L112.4 122.4 L112.4 126.4 L95.6 129.0 Z" />
            <path d="M97.2 132.4 L110.8 129.8 L110.8 133.8 L97.2 136.4 Z" />
            <path d="M98.8 139.8 L109.2 137.2 L109.2 141.2 L98.8 143.8 Z" />
            <path d="M100.4 147.2 L107.6 144.6 L107.6 148.6 L100.4 151.2 Z" />
            <path d="M100.5 152 L107.5 150.5 L104 156 Z" />
          </g>
        </svg>
        <p className="meraki-intro__word font-display">MERAKI</p>
      </div>
    </div>
  );
};

export default MerakiIntro;
