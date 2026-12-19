export const practiceLocations = [
  { slug: "hamilton", days: "Monday to Friday", city: "Hamilton", practice: "Dr. Akshay Parmar, Prosthodontist", address: "1544 Kuser Road, Suite C3", locality: "Hamilton, NJ 08619", phone: "(609) 585-1616", telephone: "tel:+16095851616", description: "For patients in Hamilton, Princeton, Robbinsville and the surrounding Mercer County communities, Dr. Parmar sees patients at 1544 Kuser Road in Hamilton Township." },
] as const;
export type LocationSlug = typeof practiceLocations[number]["slug"];

/** Dr. Parmar also works as an associate in Jersey City; the site mentions it in one line, not as a location. */
export const associateNote = { text: "Dr. Parmar also sees patients as an associate at Dental Associates of Jersey City.", phone: "(201) 433-0773", telephone: "tel:+12014330773" };

/** Consultation fee and financing, shown wherever a patient decides whether to call. */
export const consultInfo = {
  short: "Specialist consultations are paid visits. Call to confirm the fee and what it includes. Considering CareCredit or Cherry? Call to confirm current availability before applying.",
};
