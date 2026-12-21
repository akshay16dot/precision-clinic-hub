export type CareGuide = {
  slug: string;
  title: string;
  description: string;
  heading: string;
  accent: string;
  intro: string;
  specialist?: boolean;
  questions: [string, string][];
  related: string[][];
};
export const guides: CareGuide[] = [
  {
    slug: "dental-exams-hamilton-nj",
    title: "Dental Exams & Cleanings in Hamilton, NJ | Meraki",
    description: "Call Meraki in Hamilton for a routine dental exam. Ask about cleaning availability, X-rays and fees before your appointment on Kuser Road.",
    heading: "Dental exams", accent: "& cleanings",
    intro: "You can come to Meraki for a checkup even if you have no concerns about your teeth. Call for a routine exam and let us know if you would also like a cleaning.",
    questions: [
      ["What if it’s been years since my last visit?", "You don’t need to explain the gap. Start with what matters to you today. If you feel nervous, let us know before the exam and tell us what would help you feel more comfortable."],
      ["Can I have my teeth cleaned at the same visit?", "Ask when you call. A cleaning needs its own time on the schedule. The team will check availability and explain whether a separate hygiene visit may be needed."],
      ["What if I already have a dentist’s X-rays?", "Tell the team when they were taken. We can explain how to transfer them securely. Your dentist will review what is available and discuss whether any additional images are needed."],
      ["What will my visit cost?", "Meraki is a fee-for-service practice. Ask for the exam fee and separate estimates for X-rays and cleaning before booking. A specialist consultation is a different, paid appointment."],
      ["What if I have crowns or implants?", "Mention them when you call. You can start with a regular exam. If you want a second opinion about an existing treatment plan or an implant problem, ask for a specialist appointment."]
    ],
    related: [["new-patients-hamilton-nj", "Your first visit"],["preventive-dental-care-hamilton-nj","Planning ongoing care"],["dental-crowns-bridges-hamilton-nj","Crowns & bridges"]]
  },
  {
    slug: "new-patients-hamilton-nj", title: "New Dental Patients in Hamilton, NJ | Meraki Prosthodontics",
    description: "Plan a first visit to Meraki at 1544 Kuser Road, Suite C3. Choose a dental exam or a paid prosthodontic consultation with Dr. Akshay Parmar.",
    heading: "Your first visit", accent: "to Meraki",
    intro: "New here? Call for a checkup or request a paid specialist visit. If you’re unsure, just tell us what prompted you to call.",
    questions: [
      ["I just need a checkup. What should I ask for?", "Ask for a new patient exam. If you would like a cleaning too, we will check hygiene availability separately. You do not need to request a specialist visit for a routine exam."],
      ["I already have a treatment plan. Where do I start?", "Ask for a paid second opinion with Dr. Parmar. The team will confirm the consultation fee and explain how to share the plan and any recent images securely."],
      ["What should I bring?", "Bring your questions, a list of current medications and any records the office has requested. If you wear a removable appliance you would like to discuss, bring it with you."],
      ["How does payment work?", "We are a fee-for-service practice. Before you book, ask what the appointment includes, what you may pay separately and how to check your own dental benefits."]
    ],
    related: [["dental-exams-hamilton-nj","My first dental exam"],["preventive-dental-care-hamilton-nj","Cleaning availability"],["dental-second-opinion-hamilton-nj","Second opinions"],["locations/hamilton","Directions to Suite C3"]]
  },
  {
    slug: "dental-crowns-bridges-hamilton-nj",title: "Dental Crowns & Bridges in Hamilton, NJ | Meraki",
    description: "Explore options for a broken or missing tooth in Hamilton. Learn what to ask about a dental crown, a bridge or an implant with Dr. Akshay Parmar.",
    heading: "Dental crowns",accent: "& bridges",
    intro: "A crown covers a tooth. A bridge fills a gap with a replacement tooth supported by neighboring teeth or implants. The first question is what can be preserved.",
    questions: [
      ["Does a broken tooth always need a crown?", "The answer depends on the location of the break, how much tooth remains and the way your teeth meet. A repair or filling may also be worth discussing."],
      ["How do a bridge and an implant differ?", "A conventional bridge uses adjacent teeth for support. An implant can support a replacement tooth independently and involves surgery. Ask how each choice affects nearby teeth, timing and maintenance."],
      ["What if an existing crown feels loose?", "Call and describe what has changed so the team can direct you to the right visit. If the crown is on an implant, tell the office when scheduling."]
    ], related:[["tooth-colored-fillings-hamilton-nj","Tooth-colored fillings"],["implant-restoration-hamilton-nj","Implant crowns"],["full-mouth-reconstruction-new-jersey","Rebuilding a bite"]]
  },
  {
    slug:"tooth-colored-fillings-hamilton-nj",title:"Tooth-Colored Fillings in Hamilton, NJ | Meraki",
    description:"Ask about a chipped tooth or an old filling at a Hamilton dental exam. Learn how the size and location of a repair shape the options.",
    heading:"Tooth-colored",accent:"fillings",
    intro:"A small chip or a worn filling can raise a simple question. Can the tooth be repaired while keeping as much of it as possible?",
    questions:[
      ["What is a tooth-colored filling?", "It is a material called composite resin that can be matched to the shade of a tooth and shaped directly in the mouth."],
      ["Can an old filling be repaired?", "Sometimes only an edge needs attention. A dentist will check the filling and the surrounding tooth before discussing repair, replacement or another option."],
      ["Will the repair happen at my first visit?", "Call to arrange an examination first. Treatment time depends on the findings and the schedule. Ask for an estimate before deciding how to proceed."]
    ],related:[["dental-exams-hamilton-nj","Dental exams"],["dental-crowns-bridges-hamilton-nj","When to consider a crown"]]
  },
  {
    slug:"implant-restoration-hamilton-nj",title:"Implant Crown & Full-Arch Bridge Repair in Hamilton, NJ | Meraki",
    description:"Have a loose implant crown or chipped bridge? Ask Dr. Akshay Parmar about evaluating an existing implant restoration in Hamilton, NJ.",
    heading:"Implant crowns",accent:"& bridge repair",specialist:true,
    intro:"When an implant tooth moves or chips, the part you see may be only one piece of the problem. A prosthodontic evaluation can help identify what needs attention.",
    questions:[
      ["Could the crown be the problem?", "The implant in the bone, the connector and the crown are separate parts. Dr. Parmar can examine the restoration and discuss whether further imaging or records are needed."],
      ["What if another office placed the implant?", "If available, ask for the implant brand, component details and prior images. Call us for secure transfer instructions. Compatibility and the condition of each part affect the options."],
      ["Can an existing full-arch bridge be repaired?", "It depends on the material, the framework and the cause of the damage. Ask which parts may be reusable, how long a repair might take and what you could wear in the meantime."]
    ],related:[["failed-dental-implant-revision","Implant second opinions"],["full-arch-implants-new-jersey","Full-arch options"],["dental-implants-new-jersey","Dental implant planning"]]
  },
  {
    slug:"dental-second-opinion-hamilton-nj",title:"Dental Second Opinions in Hamilton, NJ | Dr. Akshay Parmar",
    description:"Ask a Hamilton prosthodontist to review existing crowns, veneers or bridges, or arrange a paid second opinion before deciding on a new treatment plan.",
    heading:"A second opinion",accent:"before you decide",specialist:true,
    intro:"If a treatment plan involves several teeth, it can be hard to know where to begin. Bring the plan and the questions that matter most to you.",
    questions:[
      ["What can we review together?", "Ask which teeth may be preserved, what needs attention first and whether treatment could be done in stages. Dr. Parmar will explain what he can assess at this visit and where more information is needed."],
      ["What should I request from my dentist?", "A written plan, recent images and any implant records can be useful. Call for secure transfer instructions before sending anything."],
      ["Is this the same as a checkup?", "This paid consultation focuses on your treatment decision. Routine examinations and hygiene are scheduled separately. Confirm fees and any additional charges before booking."]
    ],related:[["failed-dental-implant-revision","Concerns about an implant"],["full-mouth-reconstruction-new-jersey","Full-mouth rehabilitation"],["prosthodontist-vs-oral-surgeon","Choosing a specialist"]]
  },
  {
    slug:"preventive-dental-care-hamilton-nj",title:"Teeth Cleaning & Preventive Care in Hamilton, NJ | Meraki",
    description:"Call Meraki in Hamilton, NJ to ask about teeth cleaning appointments, exam timing and ongoing care for natural teeth, crowns, bridges and implants.",
    heading:"Teeth cleaning",accent:"& preventive care",
    intro:"Due for a cleaning? Call our Hamilton office to check availability. If you’d also like an exam, ask whether both visits can happen on the same day.",
    questions:[
      ["What should I ask when I call?", "Tell us whether you’re new to Meraki or returning for regular care. Ask when the next cleaning is available, whether an exam is needed and what each visit costs."],
      ["How often should I come back?", "Your dentist can recommend a schedule based on your gums, previous dental work and any changes since your last visit. Ask which appointments you should arrange before leaving."],
      ["What changes after a bridge or implant?", "Ask the team to show you how to reach the spaces around and under your restoration, and which tools suit its design."],
      ["Can I continue with my regular dentist?", "Tell us who already looks after your teeth. You can discuss which checks belong with your dentist and when a specialist review would be useful."]
    ],related:[["dental-exams-hamilton-nj","Arrange a checkup"],["implant-restoration-hamilton-nj","Existing implant restorations"]]
  }
];
