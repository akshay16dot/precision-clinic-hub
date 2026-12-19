import { Link } from "react-router-dom";

const ConsultationLink = ({
  className = "",
  onDark = false,
  label = "Request a paid consultation",
  to = "/contact/#consultation-request",
}: { className?: string; onDark?: boolean; label?: string; to?: string }) => (
  <Link
    to={to}
    className={`cta-tactile inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-center font-body text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${onDark ? "bg-primary-foreground text-navy hover:bg-white focus-visible:outline-white" : "bg-moss text-navy font-semibold hover:brightness-95 focus-visible:outline-navy"} ${className}`}
  >
    {label}
  </Link>
);

export default ConsultationLink;
