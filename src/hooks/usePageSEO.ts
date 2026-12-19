import { useEffect } from "react";

/**
 * Central SEO hook.
 *
 * Metadata for every route lives in the PAGE_SEO map below, keyed by path.
 * Page components can keep passing title/description as before, but the map
 * wins when it has an entry. That way all site metadata is edited in one file
 * instead of across 28 page components.
 *
 * To change a page's title or description, edit PAGE_SEO. Do not edit the page.
 */

interface PageSEO {
  title: string;
  description: string;
  /** Optional explicit route path. Defaults to window.location.pathname. */
  path?: string;
  /** Full override URL. Wins over `path`. */
  canonical?: string;
  /** Absolute or root-relative image. Defaults to the site OG image. */
  image?: string;
  /** Open Graph type. */
  type?: string;
  noindex?: boolean;
}

const BASE_URL = "https://drparmardds.com";
const SITE_NAME = "Meraki, Dr. Akshay Parmar, Prosthodontist";
const DEFAULT_IMAGE = "/og-image.png?v=3";

type SeoEntry = { title: string; description: string };

const PAGE_SEO: Record<string, SeoEntry> = {
  "/": {
    title: "Meraki | Dr. Akshay Parmar, Prosthodontist in Hamilton, NJ",
    description: "Routine dental exams, implants, full-mouth reconstruction and maxillofacial care in Hamilton, NJ with board-certified prosthodontist Dr. Akshay Parmar and team.",
  },
  "/about": {
    title: "About Dr. Akshay Parmar | Board-Certified Prosthodontist",
    description: "Explore Dr. Parmar’s training, credentials and treatment philosophy. Seeing patients in Hamilton, NJ.",
  },
  "/contact": {
    title: "Dental Exams & Specialist Visits | Meraki, Hamilton, NJ",
    description: "Call for a routine dental exam or request a paid specialist consultation with Dr. Akshay Parmar in Hamilton. Confirm fees and hygiene availability before booking.",
  },

  // Service pages
  "/dental-implants-new-jersey": {
    title: "Dental Implants in Hamilton Township, NJ | Dr. Akshay Parmar",
    description: "Replace missing teeth with dental implants in Hamilton Township, NJ. Explore single-tooth implants, bridges, and implant dentures with Dr. Akshay Parmar.",
  },
  "/full-arch-implants-new-jersey": {
    title: "All-on-4 & All-on-X Implants in Hamilton Township, NJ",
    description: "Explore fixed full-arch teeth with All-on-4 and All-on-X dental implants. See board-certified prosthodontist Dr. Akshay Parmar in Hamilton Township, NJ.",
  },
  "/immediate-implant-rehabilitation": {
    title: "Same-Day Dental Implants & Temporary Teeth | Hamilton, NJ",
    description:
      "Can you get a temporary tooth the day your implant is placed? Dr. Parmar explains when this is possible and how healing affects your final tooth.",
  },
  "/full-mouth-reconstruction-new-jersey": {
    title: "Full-Mouth Reconstruction & Rehabilitation | Hamilton, NJ",
    description:
      "Explore options for worn, broken or missing teeth with Dr. Akshay Parmar in Hamilton, NJ. Learn how a prosthodontist plans bite repair and staged treatment.",
  },
  // Deconflicted from the page above: this one is bite and vertical dimension.
  "/tooth-wear-rehabilitation": {
    title: "Worn Teeth and Bite Reconstruction | Hamilton Township NJ",
    description:
      "Severe wear, erosion and collapsed bite. Recovering lost vertical dimension with restorations planned around how your jaw actually works.",
  },
  "/veneers-aesthetic-reconstruction": {
    title: "Porcelain Veneers in Hamilton Township, NJ | Dr. Akshay Parmar",
    description: "Considering porcelain veneers in Hamilton Township, NJ? See a before-and-after case and learn how Dr. Akshay Parmar evaluates your smile, teeth, and bite.",
  },
  "/maxillofacial-rehabilitation": {
    title: "Maxillofacial Prosthodontics, Oral Cancer Care | NJ",
    description:
      "Dr. Akshay Parmar offers intraoral prostheses, obturators, implant reconstruction and facial prostheses after cancer treatment or injury in Hamilton, NJ.",
  },
  "/smile-design": {
    title: "Digital Smile Design | Hamilton Township, NJ Prosthodontist",
    description:
      "Facial-driven digital smile design and photographic planning, so you preview and approve the result before any tooth is touched.",
  },
  "/teeth-whitening": {
    title: "Professional Teeth Whitening | Hamilton Township, NJ",
    description:
      "Specialist-supervised in-office and take-home whitening, including what to do when you already have crowns, veneers or bonded restorations.",
  },

  // Maxillofacial prosthetics. One page per prosthesis type: the category has
  // almost no real competition, and per-type pages are what rank for the queries
  // patients actually use ("prosthetic nose after cancer", "prosthetic ear").
  "/nasal-prosthesis": {
    title: "Nasal Prosthesis (Prosthetic Nose) | Maxillofacial Prosthodontist NJ",
    description:
      "Custom silicone nasal prostheses after cancer surgery, Mohs resection or trauma. How they are made, how they attach, and how long they last.",
  },
  "/auricular-prosthesis": {
    title: "Auricular Prosthesis (Prosthetic Ear) | Maxillofacial Prosthodontist NJ",
    description:
      "Custom silicone ear prostheses for microtia, cancer surgery and trauma. Adhesive versus implant retention, and how the opposite ear is mirrored.",
  },
  "/orbital-prosthesis": {
    title: "Orbital Prosthesis After Eye Removal | Maxillofacial Prosthodontist NJ",
    description:
      "Custom orbital prostheses after exenteration, with a hand-painted iris matched to your remaining eye. How it differs from an ocular prosthesis.",
  },
  "/facial-prosthesis-insurance-coverage": {
    title: "Does Insurance Cover a Facial Prosthesis? Medicare Codes Explained",
    description:
      "Insurance coverage for nasal, orbital and auricular prostheses: the Medicare HCPCS codes, what triggers replacement, and how to appeal a denial.",
  },

  // Full-arch commercial cluster. The cost page is the highest-intent query in
  // this market and currently has no authoritative local answer.
  "/all-on-4-cost-new-jersey": {
    title: "All-on-4 Cost in New Jersey: An Honest Breakdown | Prosthodontist",
    description:
      "What All-on-4 actually costs in New Jersey, what drives the price from $15,000 to $40,000 per arch, and why quotes differ so widely.",
  },
  "/all-on-4-vs-all-on-6": {
    title: "All-on-4 vs All-on-6 vs Zygomatic: How to Choose | NJ Prosthodontist",
    description:
      "When four implants is enough, when you need six, and when zygomatic implants are the right answer. An honest comparison from a board-certified prosthodontist.",
  },

  // Anterior aesthetics
  "/front-tooth-implant-new-jersey": {
    title: "Front Tooth Implants & Same-Day Temporary Teeth | Hamilton, NJ",
    description:
      "Learn how Dr. Parmar plans a temporary front tooth for the day of surgery, protects your gumline and fits the final crown after healing.",
  },

  // The STABLE Protocol. Brand asset: establishes authorship without
  // publishing the paid course content.
  "/stable-protocol": {
    title: "The STABLE Protocol\u2122 | Soft Tissue And Bone Level Esthetics",
    description:
      "The STABLE Protocol\u2122, developed by Dr. Akshay Parmar: a tissue-first system for implants, immediate placement, full-arch and aesthetic restorative work.",
  },

  "/patient-questions": {
    title: "140+ Dental Questions Answered | Implants, All-on-4, Veneers",
    description:
      "Plain answers to 140+ patient questions about implants, All-on-4, dentures, veneers, costs, recovery and complications from a prosthodontist.",
  },

  // Revision and specialist choice
  "/failed-dental-implant-revision": {
    title: "Failed Dental Implant Second Opinion | Hamilton, NJ",
    description:
      "See Dr. Akshay Parmar in Hamilton for a dental implant second opinion. Learn what to bring, how he checks your implant and which parts may be saved.",
  },
  "/prosthodontist-vs-oral-surgeon": {
    title: "Prosthodontist vs Oral Surgeon vs Periodontist for Implants",
    description:
      "Who should place and restore your dental implants? What each specialty is trained to do, and how to decide which one your case actually needs.",
  },

  // Conversion paths
  "/clinical-assessment": {
    title: "Dental Implant Self-Assessment | Hamilton Township, NJ",
    description:
      "Answer a few questions about your teeth and understand which treatment options fit your situation, before you book anything.",
  },
  "/virtual-consultation": {
    title: "Virtual Consultation with a Prosthodontist | New Jersey",
    description:
      "Request a paid virtual consultation with Dr. Akshay Parmar for implant planning, full-arch treatment or a second opinion. Call to confirm the fee.",
  },
  "/patients-traveling-to-hamilton": {
    title: "Traveling to Hamilton for Prosthodontic Care | Dr. Parmar",
    description:
      "Plan specialist implant, full-arch, reconstruction or maxillofacial care in Hamilton, NJ. Virtual consultation, records, travel and coordinated visits.",
  },

  // Regional patient guides. Each page addresses a distinct travel corridor
  // with original guidance rather than repeating generic city text.
  "/prosthodontist-princeton-nj": {
    title: "Prosthodontist Near Princeton, NJ | Implants & Reconstruction",
    description:
      "Traveling from Princeton or West Windsor? Plan a paid consultation for implants or reconstruction at Meraki in Hamilton, NJ. Find directions and what to bring.",
  },
  "/prosthodontist-mercer-county-nj": {
    title: "Prosthodontist in Mercer County, NJ | Dr. Akshay Parmar",
    description:
      "Specialist implants, full-arch care, aesthetic reconstruction and maxillofacial prosthodontics in Hamilton for patients across Mercer County.",
  },
  "/prosthodontist-robbinsville-cranbury-nj": {
    title: "Prosthodontist Near Robbinsville & Cranbury, NJ",
    description:
      "Implants, All-on-4, second opinions and complex reconstruction near Robbinsville, East Windsor, Hightstown and Cranbury, NJ.",
  },
  "/prosthodontist-bucks-county-pa": {
    title: "Prosthodontist Near Bucks County, PA | Hamilton, NJ",
    description:
      "Specialist implant and reconstructive care in Hamilton for patients traveling from Yardley, Newtown, Lower Makefield and Bucks County.",
  },
  "/prosthodontist-new-brunswick-edison-nj": {
    title: "Prosthodontist Near New Brunswick & Edison, NJ",
    description:
      "Advanced implants, full-arch treatment, corrective care and maxillofacial prosthodontics for New Brunswick, Edison and Central Jersey patients.",
  },

  // Proof
  "/clinical-cases": {
    title: "All-on-4, All-on-6 & Full-Mouth Before and After Cases | NJ",
    description:
      "Documented All-on-4, All-on-6, full-arch implant, veneer and full-mouth reconstruction cases treated by Dr. Akshay Parmar in Hamilton Township, NJ.",
  },
  "/clinical-case/full-mouth-rehabilitation": {
    title: "Full-Mouth Rehabilitation Case | Dr. Akshay Parmar",
    description:
      "A documented full-mouth rehabilitation case addressing severe wear, failing restorations and bite instability with implants, crowns and bridges.",
  },
  "/clinical-case/bite-reconstruction": {
    title: "Bite Reconstruction Case for Severe Tooth Wear | NJ",
    description:
      "A documented implant-supported bite reconstruction case addressing severe wear, loss of vertical dimension and posterior collapse.",
  },
  "/clinical-case/full-arch-implant-reconstruction": {
    title: "Full-Arch Implant Reconstruction Case | All-on-X NJ",
    description:
      "A documented fixed full-arch implant case for non-restorable teeth affected by extensive caries and periodontal breakdown.",
  },
  "/clinical-case/failed-implant-rehabilitation": {
    title: "Failed Implant Prosthesis Correction Case | NJ",
    description:
      "A documented corrective case addressing a fractured, poorly fitting implant prosthesis, unstable bite and compromised tissue health.",
  },
  "/clinical-case/implant-overdenture": {
    title: "Implant Overdenture Case | Denture Stability NJ",
    description:
      "A documented implant-assisted overdenture case addressing poor denture retention, chewing difficulty and functional confidence.",
  },
  "/clinical-case/anterior-implant-aesthetics": {
    title: "Anterior Implant and Soft-Tissue Aesthetic Case | NJ",
    description:
      "A documented anterior aesthetic correction case addressing grey shadowing, thin soft tissue and compromised restorative contours.",
  },
  "/testimonials": {
    title: "Dr. Akshay Parmar Patient Reviews | Meraki, Hamilton NJ",
    description: "Read selected Google reviews of Dr. Akshay Parmar, Prosthodontist in Hamilton, NJ. Visit the original listings or explore before and after treatment photos.",
  },
  "/professional-testimonials": {
    title: "What Referring Dentists Say | Dr. Akshay Parmar, NJ",
    description:
      "Feedback from general dentists and specialists who refer complex implant and prosthodontic cases to our Hamilton Township practice.",
  },
  "/leave-review": {
    title: "Leave a Review | Dr. Akshay Parmar, Hamilton Township NJ",
    description:
      "Share your experience with our Hamilton Township prosthodontic practice. Your feedback helps other patients find specialist care.",
  },

  // Education
  "/patient-education": {
    title: "Patient Education: Implants, Dentures and Reconstruction",
    description:
      "Plain-language answers on dental implants, dentures, full-arch treatment and full mouth reconstruction, written by a prosthodontist.",
  },
  "/professional-education": {
    title: "STABLE Academy | Dental Education with Dr. Akshay Parmar",
    description: "Explore STABLE Academy, Dr. Akshay Parmar’s education brand for dental professionals, covering fixed, removable, implant and maxillofacial prosthodontics, aesthetics, occlusion and digital workflows.",
  },

};

/** Normalize a pathname for map lookup and canonical building. */
function normalizePath(raw: string): string {
  const clean = raw.split("?")[0].split("#")[0].toLowerCase();
  if (clean === "" || clean === "/") return "/";
  return clean.replace(/\/+$/, "");
}

/** Canonical URLs must match sitemap.xml byte for byte. */
function canonicalFor(path: string): string {
  return path === "/" ? `${BASE_URL}/` : `${BASE_URL}${path}/`;
}

function absolute(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${BASE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

/** Create the tag if missing, then set its content. */
function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function usePageSEO({
  title,
  description,
  path,
  canonical,
  image = DEFAULT_IMAGE,
  type,
  noindex = false,
}: PageSEO) {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);

    const routePath = normalizePath(path ?? window.location.pathname);
    const entry = PAGE_SEO[routePath];

    // The central map wins. Props are the fallback for any route not listed.
    const finalTitle = entry?.title ?? title;
    const finalDescription = entry?.description ?? description;
    const url = canonical ? absolute(canonical) : canonicalFor(routePath);
    const imageUrl = absolute(image);
    const ogType = type ?? "website";

    document.title = finalTitle;

    upsertMeta("name", "description", finalDescription);
    upsertLink("canonical", url);

    // Open Graph
    upsertMeta("property", "og:title", finalTitle);
    upsertMeta("property", "og:description", finalDescription);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("property", "og:image:alt", image === DEFAULT_IMAGE ? SITE_NAME : finalTitle);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_US");

    // Twitter
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", finalTitle);
    upsertMeta("name", "twitter:description", finalDescription);
    upsertMeta("name", "twitter:image", imageUrl);

    const pageSchema = document.getElementById("meraki-page") ?? document.createElement("script");
    pageSchema.id = "meraki-page";
    pageSchema.setAttribute("type", "application/ld+json");
    pageSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: finalTitle,
      description: finalDescription,
      inLanguage: "en-US",
      isPartOf: { "@id": BASE_URL + "/#website" },
      publisher: { "@id": BASE_URL + "/#hamilton-practice" },
      about: { "@id": BASE_URL + "/#akshay-parmar" },
    });
    document.head.appendChild(pageSchema);

    // Robots. Keep "follow" even when noindex so link equity still flows.
    upsertMeta(
      "name",
      "robots",
      noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // Deliberately no cleanup function.
    // The previous version reset document.title on unmount, which made the title
    // flash back to the homepage title on every route change. Each route sets its
    // own tags on mount, so there is nothing to tear down.
  }, [title, description, path, canonical, image, type, noindex]);
}
