import { Link } from "react-router-dom";
import earBefore from "@/assets/ear-case-before.webp";
import earAfter from "@/assets/ear-case-after.webp";

const MaxfacStrip = () => (
  <section aria-labelledby="facial-care" className="bg-background px-5 py-10 md:px-10 md:py-16">
    <div className="mx-auto grid max-w-5xl items-center gap-7 md:grid-cols-2 md:gap-12">
      <div>
        <p className="font-body text-xs uppercase tracking-[0.14em] text-brass">Maxillofacial prosthetics</p>
        <h2 id="facial-care" className="mt-4 text-balance font-display text-3xl font-light leading-tight text-navy lg:text-5xl">
          Care for the mouth, <span className="italic">jaw and face</span>
        </h2>
        <p className="mt-4 font-body text-base leading-relaxed text-charcoal-light">
          After cancer treatment, surgery or injury, Dr. Parmar can help close an opening in the palate with a custom prosthesis, replace teeth with implants or restore a missing facial feature.
        </p>
        <p className="mt-4 font-body text-sm leading-relaxed text-charcoal-light">
          Fellowship-trained in maxillofacial prosthetics at Memorial Sloan Kettering.
        </p>
        <Link to="/maxillofacial-rehabilitation" className="mt-3 inline-block py-3 font-body text-sm text-navy underline underline-offset-4">
          Explore oral and facial prosthetics
        </Link>
        <Link to="/refer-a-patient/" className="block w-fit py-3 font-body text-sm font-semibold text-navy underline underline-offset-4">Refer a Patient</Link>
        <Link to="/clinical-cases/#lower-jaw-resection-overdenture" className="block w-fit py-3 font-body text-sm text-navy underline underline-offset-4">
          See an implant case after jaw reconstruction
        </Link>
      </div>
      <figure>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <img src={earBefore} alt="Implants and support bar before fitting the ear" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <p className="mt-2 font-body text-xs text-charcoal-light">Before</p>
          </div>
          <div>
            <img src={earAfter} alt="Silicone ear prosthesis fitted to the support bar" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <p className="mt-2 font-body text-xs text-charcoal-light">After</p>
          </div>
        </div>
        <figcaption className="mt-3 font-display text-xl italic leading-snug text-navy">
          A silicone ear held in place by a hidden bar attached to implants.
        </figcaption>
      </figure>
    </div>
  </section>
);

export default MaxfacStrip;
