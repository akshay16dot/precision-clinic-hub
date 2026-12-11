import LocationCards from "@/components/LocationCards";
import { consultInfo } from "@/data/practiceLocations";
export default function LocationsSection() {
 return <section className="px-6 pb-16 pt-4 md:px-8 md:pb-24 md:pt-8 bg-background" id="locations"><div className="luxury-container max-w-5xl">
  <div className="text-center max-w-2xl mx-auto mb-10">
   <p className="font-body text-xs uppercase tracking-[0.12em] text-brass mb-4">Hamilton, New Jersey</p>
   <h2 className="font-display text-4xl md:text-5xl font-light text-navy">Visit the practice in <span className="italic">Hamilton.</span></h2>
   <p className="font-body text-sm text-charcoal-light leading-relaxed mt-5">Dr. Parmar sees patients at 1544 Kuser Road, Monday to Friday, by appointment. Call the practice to arrange your consultation.</p>
   <p className="font-body text-[13px] italic text-charcoal-light leading-relaxed mt-3">{consultInfo.short}</p>
  </div><LocationCards />
 </div></section>;
}
