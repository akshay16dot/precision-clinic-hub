import { Link } from "react-router-dom";
import smileBefore from "@/assets/all-on-four-smile-before.webp";
import smileAfter from "@/assets/all-on-four-smile-after.webp";
import dentureBefore from "@/assets/all-on-four-dentures-before.webp";
import intraoralAfter from "@/assets/all-on-four-intraoral-after.webp";
import bridgeHealing from "@/assets/lower-front-bridge-healing.webp";
import bridgeFinal from "@/assets/lower-front-bridge-final.webp";
import zirconiaBefore from "@/assets/dual-arch-zirconia-before.webp";
import zirconiaFinal from "@/assets/dual-arch-zirconia-final.webp";
import allxSmileBefore from "@/assets/allx-both-jaws-smile-before.webp";
import allxSmileAfter from "@/assets/allx-both-jaws-smile-after.webp";
import faceBefore from "@/assets/patientC-before-face.jpg";
import earBefore from "@/assets/ear-case-before.webp";
import earAfter from "@/assets/ear-case-after.webp";
import faceAfter from "@/assets/patientC-after-face.jpg";
import overdenture from "@/assets/fibula-overdenture-detail.webp";
import overdentureVideo from "@/assets/lower-jaw-overdenture-demonstration.mp4";

interface ClinicalCase {
  id: string;
  title: string;
  summary: string;
  treatment: string;
  linkLabel: string;
  photos: { src: string; caption: string }[];
  video?: { src: string; description: string };
}

const cases: ClinicalCase[] = [
  {
    id: "complete-smile-rehabilitation",
    title: "Complete smile rehabilitation",
    summary: "She stopped smiling for photographs. This is her now.",
    treatment: "/full-mouth-reconstruction-new-jersey",
    linkLabel: "Explore full-mouth reconstruction",
    photos: [
      { src: faceBefore, caption: "Before treatment" },
      { src: faceAfter, caption: "After treatment" },
    ],
  },
  {
    id: "all-on-4-from-dentures",
    title: "From dentures to fixed All-on-4 teeth",
    summary: "Smile and close-up views show the existing dentures and the final implant-supported teeth.",
    treatment: "/full-arch-implants-new-jersey",
    linkLabel: "Explore full-arch implants",
    photos: [
      { src: smileBefore, caption: "Smile with the existing dentures" },
      { src: smileAfter, caption: "Smile with the final All-on-4 teeth" },
      { src: dentureBefore, caption: "Close-up of the existing dentures" },
      { src: intraoralAfter, caption: "Close-up of the final implant-supported teeth" },
    ],
  },
  {
    id: "lower-front-dental-bridge",
    title: "A bridge for missing lower front teeth",
    summary: "After extraction, temporary teeth and a gum tissue graft were part of healing. The final bridge replaced four missing teeth and was supported by the two canines.",
    treatment: "/full-mouth-reconstruction-new-jersey",
    linkLabel: "Explore restorative treatment",
    photos: [
      { src: bridgeHealing, caption: "Healing stage before the final bridge" },
      { src: bridgeFinal, caption: "Final lower front bridge in place" },
    ],
  },
  {
    id: "implant-retained-ear",
    title: "An implant-retained silicone ear",
    summary: "Implants were placed beside the ear canal and joined by a Hader bar. The hand-tinted silicone ear clips onto the bar.",
    treatment: "/maxillofacial-rehabilitation",
    linkLabel: "Explore maxillofacial care",
    photos: [
      { src: earBefore, caption: "Implants and the Hader bar in place" },
      { src: earAfter, caption: "Silicone ear prosthesis attached" },
    ],
  },
  {
    id: "lower-jaw-resection-overdenture",
    title: "Removable teeth after lower jaw reconstruction",
    summary: "After reconstruction using bone from the lower leg (a fibula flap), dental implants and a titanium framework supported a removable denture designed for daily cleaning.",
    treatment: "/maxillofacial-rehabilitation",
    linkLabel: "Explore maxillofacial care",
    photos: [{ src: overdenture, caption: "Underside of the removable implant overdenture" }],
    video: {
      src: overdentureVideo,
      description: "The clip shows the lower-jaw implant attachments and how the removable denture looks from both sides.",
    },
  },
  {
    id: "dual-arch-zirconia",
    title: "All-on-X zirconia teeth for both jaws",
    summary: "Missing, broken, and loose teeth affected by gum disease were replaced with fixed zirconia teeth. A thin layer of pink porcelain was used at the gumline.",
    treatment: "/full-arch-implants-new-jersey",
    linkLabel: "Explore All-on-X treatment",
    photos: [
      { src: allxSmileBefore, caption: "Smile before treatment" },
      { src: allxSmileAfter, caption: "Smile with the final zirconia teeth" },
      { src: zirconiaBefore, caption: "Before treatment with missing and damaged teeth" },
      { src: zirconiaFinal, caption: "Final upper and lower zirconia teeth in place" },
    ],
  },
];

const FeaturedClinicalCases = () => (
  <section id="featured-cases" aria-labelledby="featured-cases-heading" className="scroll-mt-2 bg-background px-4 py-9 sm:px-6 md:py-16">
    <div className="mx-auto max-w-5xl">
      <h2 id="featured-cases-heading" className="font-display text-3xl text-navy md:text-4xl">Featured treatment cases</h2>
      <div className="mt-6 divide-y divide-divider border-y border-divider">
        {cases.map((clinicalCase) => (
          <article
            key={clinicalCase.id}
            id={clinicalCase.id}
            aria-labelledby={`${clinicalCase.id}-heading`}
            className="scroll-mt-2 py-6 md:py-9"
          >
            <h3 id={`${clinicalCase.id}-heading`} className="mb-4 font-display text-2xl leading-tight text-navy md:text-3xl">
              {clinicalCase.title}
            </h3>

            <div className={`grid items-start gap-3 md:gap-5 ${clinicalCase.video ? "max-w-3xl sm:grid-cols-2" : "grid-cols-2"}`}>
              {clinicalCase.photos.map(({ src, caption }) => (
                <figure key={src} className="min-w-0 overflow-hidden border border-divider">
                  <img
                    src={src}
                    alt={caption}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/2] w-full bg-navy object-contain"
                  />
                  <figcaption className="px-2.5 py-2.5 text-xs leading-snug text-navy sm:px-4 sm:text-sm">
                    {caption}
                  </figcaption>
                </figure>
              ))}
              {clinicalCase.video && (
                <figure className="w-full max-w-xs">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={overdenture}
                    aria-label="Lower jaw implant overdenture demonstration"
                    aria-describedby="overdenture-video-description"
                    width="540"
                    height="960"
                    className="aspect-[9/16] w-full rounded-sm bg-navy object-contain"
                  >
                    <source src={clinicalCase.video.src} type="video/mp4" />
                    <a href={clinicalCase.video.src}>Open the overdenture demonstration video</a>
                  </video>
                  <figcaption id="overdenture-video-description" className="mt-2 text-sm leading-relaxed text-charcoal-light">
                    {clinicalCase.video.description}
                  </figcaption>
                </figure>
              )}
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal-light sm:text-base">{clinicalCase.summary}</p>
            <Link to={clinicalCase.treatment} className="mt-2 inline-flex min-h-11 items-center text-sm text-navy underline underline-offset-4">
              {clinicalCase.linkLabel}
            </Link>
            {clinicalCase.id === "all-on-4-from-dentures" && (
              <Link to="/contact#consultation-request" className="flex min-h-11 w-fit items-center font-body text-sm font-medium text-navy underline underline-offset-4">
                Ask about full-arch implants in Hamilton
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedClinicalCases;
