import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const ReadingDisclosure = ({ title, children, level = 3 }: {
  title: ReactNode;
  children: ReactNode;
  level?: 2 | 3;
}) => {
  const Heading = level === 2 ? "h2" : "h3";

  return (
    <details className="group border-b border-divider last:border-b-0">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
        <Heading className="font-display text-xl leading-snug md:text-2xl">{title}</Heading>
        <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 group-open:rotate-180" />
      </summary>
      <div className="space-y-4 pb-6 pt-2">{children}</div>
    </details>
  );
};

export default ReadingDisclosure;
