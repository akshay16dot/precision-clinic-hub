import { Component, type ReactNode } from "react";
import { practiceLocations } from "@/data/practiceLocations";

export default class SiteRecovery extends Component<{children:ReactNode}, {unavailable:boolean}> {
  state = {unavailable:false};
  static getDerivedStateFromError() { return {unavailable:true}; }
  render() {
    if (!this.state.unavailable) return this.props.children;
    const office = practiceLocations[0];
    return <main className="grid min-h-screen place-items-center bg-navy px-5 py-12 text-white">
      <section role="alert" className="mx-auto max-w-xl">
        <p className="text-xs uppercase tracking-[.16em] text-gold">Meraki Prosthodontics · Hamilton, NJ</p>
        <h1 className="mt-5 font-display text-4xl leading-tight">This page couldn’t load.</h1>
        <p className="my-5 leading-relaxed">Try reloading or call our office for an exam, a paid specialist consultation or a referral.</p>
        <div className="flex flex-wrap items-center gap-5">
          <button type="button" onClick={()=>window.location.reload()} className="min-h-12 rounded-sm bg-moss px-5 font-medium text-navy">Reload page</button>
          <a href={office.telephone} className="inline-flex min-h-12 items-center underline underline-offset-4">Call {office.phone}</a>
        </div>
        <p className="mt-7 text-sm">{office.address}, {office.locality}</p>
      </section>
    </main>;
  }
}
