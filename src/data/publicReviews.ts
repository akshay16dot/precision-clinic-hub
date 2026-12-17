import { hamiltonReviewLinks } from "@/data/reviewLinks";

const brooklyn = "https://www.google.com/maps/place/Dr.+Richard+A.+Romano/data=!4m2!3m1!1s0x89c245434022a6bf:0x5bca3d4e2a4d24fe";

// Individual five-star reviews checked at their public sources. Never combine
// host-practice ratings or imply the former Brooklyn office is a current location.
export const excerpts = [
  { id: "attentive", name: "Margette C.", quote: "Dr. Parmar is very kind and attentive.", source: "Google", location: "Hamilton", context: "Care with Dr. Parmar", url: "https://maps.app.goo.gl/9twRVghGbw82Jruh6" },
  { id: "comfort", name: "Priscilla R.", quote: "He made every step of the process easy and comfortable.", source: "Google", location: "Hamilton", context: "Care with Dr. Parmar", url: "https://maps.app.goo.gl/X3TmoeDe6FjruywV6" },
  { id: "precision", name: "Krystyna Zakoscielny", quote: "Dr Parmar is a perfectionist in his work.", source: "Google", location: "Hamilton", context: "Care with Dr. Parmar", url: hamiltonReviewLinks.read },
  { id: "visit", name: "carol rooney", quote: "On my first visit with Dr Parmar, he immediately made me feel comfortable", source: "Google", location: "Hamilton", context: "Dental implant care", url: hamiltonReviewLinks.read },
  { id: "implant", name: "Cesibel Moreno", quote: "The implant and crown look and feel great, and I’m very pleased with how everything turned out.", source: "Google", location: "Hamilton", context: "Implant and crown treatment with Dr. Parmar", url: hamiltonReviewLinks.read },
  { id: "listening", name: "Kara Ostwind", quote: "He has great bed side manner, listens, and displays patience and compassion.", source: "Google", location: "Former Brooklyn practice", context: "Dental work completed by Dr. Parmar", url: brooklyn },
  { id: "removable", name: "Big B", quote: "A beautiful masterful job.", source: "Google", location: "Former Brooklyn practice", context: "Full-mouth implants with removable teeth, treated by Dr. Parmar", url: brooklyn },
  { id: "thanks", name: "Sally Guberman", quote: "for your caring and professionalism!", source: "Google", location: "Former Brooklyn practice", context: "Thanks to Dr. Parmar and hygienist Sherene", url: brooklyn },
];
