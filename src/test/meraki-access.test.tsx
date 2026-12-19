import {cleanup,fireEvent,render,screen} from "@testing-library/react";
import {MemoryRouter,Routes,Route} from "react-router-dom";
import {afterEach,it,expect,vi} from "vitest";
import { guides } from "@/data/hamiltonCare";
import CareReview from "@/components/CareReview";
import { ArchIntro } from "@/components/SpecialistIntros";
import RoutineVisit from "@/components/RoutineVisit";
import SiteRecovery from "@/components/SiteRecovery";

vi.mock("@/components/SiteNavigation",()=>({default:()=>null}));
vi.mock("@/components/PageFooter",()=>({default:()=>null}));
afterEach(()=>{cleanup();vi.restoreAllMocks()});

it("always offers a retry and the office number if a route fails to load",()=>{
  const FailedPage=():never=>{throw new Error("Synthetic page failure")};
  vi.spyOn(console,"error").mockImplementation(()=>{});
  render(<SiteRecovery><FailedPage/></SiteRecovery>);
  expect(screen.getByRole("button",{name:"Reload page"})).toBeTruthy();
  expect(screen.getByRole("link")).toHaveAttribute("href","tel:+16095851616");
});
it.each(["hero","maintenance"])("selects full arch from the %s link without adding URL parameters",origin=>{
  const guide=guides.find(g=>g.slug==="implant-restoration-hamilton-nj")!;
  render(<MemoryRouter><Routes>
    <Route path="/" element={<ArchIntro/>}/>
    <Route path="/implant-restoration-hamilton-nj/" element={<CareReview guide={guide} implant/>}/>
  </Routes></MemoryRouter>);
  if(origin==="maintenance") fireEvent.click(screen.getByText("Maintenance"));
  const link=screen.getByText(origin==="maintenance"?/Get an existing bridge checked/:/Already have a bridge/).closest("a")!;
  expect(link).toHaveAttribute("href","/implant-restoration-hamilton-nj/");
  fireEvent.click(link);
  expect(screen.getByRole("button",{name:"All-on-4 or full arch"})).toHaveAttribute("aria-pressed","true");
});
it("keeps routine exams phone-first with optional hygiene and separate fees",()=>{
 const g=guides.find(g=>g.slug==="dental-exams-hamilton-nj")!;
 const {container}=render(<MemoryRouter><RoutineVisit guide={g}/></MemoryRouter>);
 expect(screen.getByText(/for an exam$/)).toHaveAttribute("href","tel:+16095851616");
 expect(screen.getByText(/check the hygiene schedule/)).toBeTruthy();
 expect(screen.getByText(/fee-for-service/)).toBeVisible();
 expect(container.querySelector("form")).toBeNull();
});
