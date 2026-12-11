import LocationCards from "@/components/LocationCards";
import { associateNote } from "@/data/practiceLocations";
export default function LocationsSection() {
 return <section className="px-6 py-16 md:px-8 md:py-24 bg-background" id="locations"><div className="luxury-container max-w-5xl">
  <div className="text-center max-w-2xl mx-auto mb-10">
   <p className="font-body text-xs uppercase tracking-[0.12em] text-charcoal-light mb-4">Hamilton, New Jersey</p>
   <h2 className="font-display text-4xl md:text-5xl font-light text-navy">Visit the practice in <span className="italic">Hamilton.</span></h2>
   <p className="font-body text-sm text-charcoal-light leading-relaxed mt-5">Dr. Parmar sees patients at 1544 Kuser Road, Monday to Friday, by appointment. Call the practice to arrange your consultation.</p>
  </div><LocationCards />
  <p className="font-body text-xs text-charcoal-light text-center mt-6 leading-relaxed">{associateNote.text} <a href={associateNote.telephone} className="text-navy underline underline-offset-4">{associateNote.phone}</a></p>
 </div></section>;
}
