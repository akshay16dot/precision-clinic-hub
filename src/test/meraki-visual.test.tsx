import {act,cleanup,fireEvent,render,screen} from "@testing-library/react";
import {MemoryRouter,Link} from "react-router-dom";
import {it,vi,expect,afterEach} from "vitest";
import {guides} from "@/data/hamiltonCare";
import RestorativeCare from "@/components/RestorativeCare";
import MerakiIntro from "@/components/MerakiIntro";

vi.mock("@/components/SiteNavigation",()=>({default:()=>null}));
vi.mock("@/components/PageFooter",()=>({default:()=>null}));
afterEach(()=>{cleanup();vi.useRealTimers();vi.restoreAllMocks()});

it("draws the mark on home, clears it, and uses shorter motion on the next page",()=>{
  vi.useFakeTimers();
  const {container}=render(<MemoryRouter><MerakiIntro/><Link to="/contact/">Contact</Link></MemoryRouter>);
  expect(container.querySelector(".meraki-intro__m")).toBeTruthy();
  act(()=>{vi.advanceTimersByTime(1400)});
  expect(container.querySelector(".meraki-intro")).toBeNull();
  fireEvent.click(screen.getByText("Contact"));
  expect(container.querySelector(".meraki-intro--quick")).toBeTruthy();
  act(()=>{vi.advanceTimersByTime(800)});
  expect(container.querySelector(".meraki-intro")).toBeNull();
});
it("does not cover a deep-linked booking form",()=>{
  const {container}=render(<MemoryRouter initialEntries={["/contact/#consultation-request"]}><MerakiIntro/></MemoryRouter>);
  expect(container.querySelector(".meraki-intro")).toBeNull();
});
it("honors reduced motion",()=>{
  vi.spyOn(window,"matchMedia").mockReturnValue({...window.matchMedia(""),matches:true});
  const {container}=render(<MemoryRouter><MerakiIntro/></MemoryRouter>);
  expect(container.querySelector(".meraki-intro")).toBeNull();
});
it.each(["tooth-colored-fillings-hamilton-nj","dental-crowns-bridges-hamilton-nj"])("compares illustrations in %s",slug=>{
  const filling=slug.startsWith("tooth");
  const guide=guides.find(x=>x.slug===slug)!;
  const {container}=render(<MemoryRouter><RestorativeCare guide={guide} filling={filling}/></MemoryRouter>);
  const button=screen.getByRole("button",{name:filling?"With composite":"A bridge"});
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed","true");
  expect(screen.getByRole("img")).toHaveAccessibleName(filling?/composite/:/connected/);
  expect(container.querySelector("img")).toBeNull();
  expect(screen.getByText(/separate paid appointment/)).toBeTruthy();
  expect(container.querySelector('a[href="tel:+16095851616"]')).toBeTruthy();
});
