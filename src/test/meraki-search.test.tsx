import { cleanup, render, waitFor } from '@testing-library/react';
import { vi, expect, it, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import App from '@/App';
import { guides } from '@/data/hamiltonCare';
vi.mock("@/integrations/supabase/client",()=>({supabase:{functions:{invoke:vi.fn()}}}));
HTMLDialogElement.prototype.close=function(){this.removeAttribute("open")};
window.scrollTo=vi.fn();
vi.stubGlobal('IntersectionObserver',class {observe(){} unobserve(){} disconnect(){}});
vi.stubGlobal('ResizeObserver',class {observe(){} unobserve(){} disconnect(){}});
vi.stubGlobal('fetch',vi.fn(()=>{throw Error("Offline test")}));
afterEach(cleanup);
const routes=Array.from(readFileSync("public/sitemap.xml","utf8").matchAll(/<loc>([^<]+)<\/loc>/g), m=>new URL(m[1]).pathname);
const prerender=readFileSync('scripts/prerender.mjs','utf8');
const titles=new Set<string>();
for (const path of routes) {
  it('search metadata '+path,async()=>{
    window.history.replaceState({},'',path);
    const {container}=render(<App/>);
    const url="https://drparmardds.com"+path;
    await waitFor(()=>expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(url),{timeout:2500});
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy();
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).not.toContain('noindex');
    expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(url);
    expect(prerender).toContain('"'+(path.slice(0,-1)||'/')+'"');
    expect(container.querySelectorAll('h1').length).toBe(1);
    expect(titles.has(document.title)).toBe(false);
    titles.add(document.title);
    expect(document.head.querySelector('meta[property="og:site_name"]')?.getAttribute('content')).toBe('Meraki Prosthodontics');
    expect(container.querySelector('footer')?.textContent).toContain('Meraki Prosthodontics is a registered alternate name of House of Prosthodontics LLC.');
    expect(container.querySelector('footer a[href="tel:+16095851616"]')).toBeTruthy();
    if(guides.some(g=>path==='/'+g.slug+'/')){
      for(const link of container.querySelectorAll('a[href^="/"]')){
        const dest=new URL(link.getAttribute('href')!,url).pathname.replace(/\/?$/, '/');
        expect(routes).toContain(dest);
      }
      expect(container.querySelector('form')).toBeNull();
    }
    expect(container.textContent).not.toMatch(/consultation includes (a 3D scan|full records|full photographic records)/i);
    if(path==='/refer-a-patient/'){
      expect(container.querySelector('section a[href="tel:+16095851616"]')).toBeTruthy();
      expect(container.querySelector('form')).toBeNull();
      expect(container.textContent).toContain('secure');
    }
    if(path==='/maxillofacial-rehabilitation/' || path==='/'){
      expect(container.querySelector('section a[href="/refer-a-patient/"]')).toBeTruthy();
    }
    if (['/dental-implants-new-jersey/', '/full-arch-implants-new-jersey/'].includes(path)) {
      expect(container.textContent).toContain("Nitrous oxide is available on site.");
      expect(container.textContent).toContain("Sedation with an anesthesiologist is available by arrangement.");
    }
    if (path === '/contact/') {
      expect(container.textContent).toContain("Unsure which visit");
      expect(container.querySelector('section[aria-labelledby="checkup"] a[href="tel:+16095851616"]')).toBeTruthy();
      expect(container.querySelector('section[aria-labelledby="specialist"] a[href="#consultation-request"]')?.textContent).toContain("paid");
      expect(container.querySelector('section[aria-labelledby="checkup"] form')).toBeNull();
      expect(container.textContent).toContain("Nervous about calling?");
    }
    if (path === '/preventive-dental-care-hamilton-nj/') {
      expect(document.title).toContain("Teeth Cleaning");
      expect(container.querySelector('section a[href="tel:+16095851616"]')?.textContent).toContain("Call about a cleaning");
      expect(container.querySelector('h1')?.parentElement?.textContent).toContain("check availability");
    }
    if (['/', '/dental-implants-new-jersey/', '/full-arch-implants-new-jersey/'].includes(path)) {
      expect(container.querySelector('section a[href="/full-mouth-reconstruction-new-jersey/"]')).toBeTruthy();
      if (path === '/') expect(container.querySelector('section a[href="/full-arch-implants-new-jersey/"]')?.textContent).toContain("All-on-X");
    }
    if(path==='/dental-implants-new-jersey/'){
      expect(document.title).toContain('Advanced Dental Implants');
      expect(container.querySelector('h1')?.textContent).toContain('Advanced Implants');
      for(const slug of ['immediate-implant-rehabilitation','full-arch-implants-new-jersey','failed-dental-implant-revision'])
        expect(container.querySelector('main a[href="/'+slug+'/"]')).toBeTruthy();
    }
    if (path === '/full-mouth-reconstruction-new-jersey/') {
      expect(container.textContent).not.toContain('Provisional restorations are worn throughout');
      expect(container.textContent).toContain('which temporary teeth you can wear');
    }
    if(path==='/'){
      const continuity = container.querySelector('aside[aria-label="Continuing care"]');
      expect(continuity?.textContent).toContain("Dr. Joseph Randazzo");
      expect(continuity?.textContent).toContain("January 5, 2027");
      expect(continuity?.querySelector('a[href="tel:+16095851616"]')).toBeTruthy();
      expect(continuity?.querySelector('img')).toBeNull();
      const care=container.querySelectorAll('nav[aria-label="Explore care"] a');
      expect(care).toHaveLength(4);
      for(const link of care) expect(routes).toContain(link.getAttribute('href'));
      const groups=container.querySelectorAll('nav[aria-label="Main navigation"] summary');
      expect(Array.from(groups, x=>x.textContent)).toEqual(['General Dentistry','Advanced Implants','Restorative Dentistry','Aesthetic Dentistry','Maxillofacial Prosthetics','Our Practice','New Patients']);
      for(const link of container.querySelectorAll('nav[aria-label="Main navigation"] details a')) {
        expect(routes).toContain(link.getAttribute('href'));
      }
      expect(container.querySelector('main > section')?.textContent).toContain('Board-certified prosthodontist');
      expect(container.querySelector('main > section')?.textContent).toContain('Specialist consultations are paid appointments.');
      expect(container.querySelector('h1')?.textContent).toMatch(/Comprehensive Dentistry\. Specialist Expertise\./);
      expect(container.querySelector('section a[href="/contact/#consultation-request"]')).toBeTruthy();
      expect(container.querySelector('section a[href="/dental-exams-hamilton-nj/"]')).toBeTruthy();
    }
    if(path==='/contact/')expect(container.querySelectorAll('#consultation-request form')).toHaveLength(1);
  });
}

it('shows a written-estimate guide without unconfirmed advertised prices',async()=>{
 window.history.replaceState({},'',"/all-on-4-cost-new-jersey/");
 const {container}=render(<App/>);
 await waitFor(()=>expect(document.title).toContain("Comparing Estimates"));
 expect(container.textContent).toContain("Surgery and sedation");
 expect(container.textContent).toContain("Temporary teeth");
 expect(container.textContent).toContain("The final bridge");
 expect(container.textContent).toContain("paid consultation");
 expect(container.textContent).not.toMatch(/\$[0-9]|free consultation/i);
 expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content")).not.toMatch(/\$[0-9]/);
});
