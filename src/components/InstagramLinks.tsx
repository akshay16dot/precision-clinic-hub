import { Instagram } from "lucide-react";
import { instagramAccounts } from "@/data/social";

/** The two Instagram accounts, as quiet tappable cards. */
const InstagramLinks = ({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) => (
  <ul className={`m-0 grid list-none gap-3 p-0 sm:grid-cols-2 ${className}`}>
    {instagramAccounts.map((a) => (
      <li key={a.handle}>
        <a
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram, ${a.label.toLowerCase()} account @${a.handle} (opens in a new tab)`}
          className={`group flex min-h-14 items-center gap-3 rounded-sm border px-4 py-3 text-left transition-colors duration-300 ${
            onDark ? "border-white/15 hover:border-white/50" : "border-navy/15 bg-background/60 hover:border-navy/50"
          }`}
        >
          <Instagram aria-hidden="true" size={20} strokeWidth={1.6} className={onDark ? "shrink-0 text-gold" : "shrink-0 text-brass"} />
          <span className="min-w-0">
            <span className={`block font-body text-sm font-medium ${onDark ? "text-primary-foreground" : "text-navy"}`}>@{a.handle}</span>
            <span className={`block font-body text-xs ${onDark ? "text-primary-foreground/65" : "text-charcoal-light"}`}>
              {a.label} · {a.detail}
            </span>
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export default InstagramLinks;
