import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { guides } from "@/data/hamiltonCare";
import CareReview from "@/components/CareReview";
import HeroSection from "@/components/HeroSection";
import { ArchIntro, ImmediateIntro, AdvancedIntro, MaxfacIntro } from "@/components/SpecialistIntros";
import TreatmentCasePreview from "@/components/TreatmentCasePreview";

vi.mock("@/components/SiteNavigation",()=>({default:()=>null}));
vi.mock("@/components/PageFooter",()=>({default:()=>null}));
afterEach(cleanup);

it("makes routine, aesthetic, full arch, maxillofacial and revision visits reachable from the homepage",()=>{
 const {container} = render(<MemoryRouter><HeroSection/></MemoryRouter>);
 for (const path of ["dental-exams-hamilton-nj","veneers-aesthetic-reconstruction","full-arch-implants-new-jersey","maxillofacial-rehabilitation","dental-second-opinion-hamilton-nj","implant-restoration-hamilton-nj","refer-a-patient"]) {
   expect(container.querySelector('a[href="/'+path+'/"]')).toBeTruthy();
 }
});
it("keeps the treatment stages distinct from requests to assess an existing arch",()=>{
 render(<MemoryRouter><ArchIntro/></MemoryRouter>);
 for (const [step,words] of [["Planning",/could I keep/],["Surgery",/teeth that day/],["Final teeth",/bridge feel/],["Maintenance",/bridge changes/]] as const) {
   fireEvent.click(screen.getByRole("button",{name:step}));
   expect(screen.getByRole("heading",{name:words})).toBeTruthy();
 }
 expect(screen.getByText("Get an existing bridge checked").closest("a")).toHaveAttribute("href","/implant-restoration-hamilton-nj/");
});
it("gives the patient and the referring clinician separate maxillofacial actions",()=>{
 render(<MemoryRouter><MaxfacIntro/></MemoryRouter>);
 expect(screen.getByText("Refer a Patient")).toHaveAttribute("href","/refer-a-patient/");
 expect(screen.getByText(/Call \(609/)).toHaveAttribute("href","tel:+16095851616");
 expect(screen.getByText(/paid consultation/)).toBeTruthy();
});
it("explains the difference between implant placement and wearing a temporary tooth",()=>{
 render(<MemoryRouter><ImmediateIntro/></MemoryRouter>);
 expect(screen.getByText(/is a separate decision/)).toBeTruthy();
});
it("routes existing restorations separately from advanced implant planning",()=>{
 render(<MemoryRouter><AdvancedIntro/></MemoryRouter>);
 expect(screen.getByText(/loose or chipped/).closest("a")).toHaveAttribute("href","/implant-restoration-hamilton-nj/");
});
it("offers reviews of prior work without collecting or forwarding a patient choice",()=>{
 const g=guides.find(x=>x.slug==="dental-second-opinion-hamilton-nj")!;
 const {container} = render(<MemoryRouter><CareReview guide={g} implant={false}/></MemoryRouter>);
 const start=window.location.href;
 for (const button of screen.getAllByRole("button")) {
   fireEvent.click(button);
   expect(button).toHaveAttribute("aria-pressed","true");
   expect(container.querySelectorAll('[aria-pressed="true"]')).toHaveLength(1);
   expect(window.location.href).toBe(start);
 }
 expect(container.querySelector("form")).toBeNull();
 expect(screen.getByText(/secure record transfer/)).toBeTruthy();
});
it("offers magnification for existing before and after pairs",()=>{
 render(<MemoryRouter><TreatmentCasePreview photos={[{src:"1",alt:"A",label:"Before"},{src:"2",alt:"B",label:"After"}]} title="An example" caption="Example" to="/clinical-cases"/></MemoryRouter>);
 expect(screen.getAllByRole("button",{name:/Enlarge photo/})).toHaveLength(2);
});

