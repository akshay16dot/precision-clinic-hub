import { Maximize2, X } from "lucide-react";
import { useLayoutEffect, useState, useRef } from "react";

export default function CaseGallery({before,after,label,portrait=false, subject}:{
  before:string; after:string; label:string; portrait?:boolean; subject?:string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, select] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<{width:number; height:number}|null>(null);
  useLayoutEffect(()=>{
    const v = viewport.current;
    if (!v) return;
    v.scrollLeft = (v.scrollWidth-v.clientWidth)/2;
    v.scrollTop = (v.scrollHeight-v.clientHeight)/2;
  },[zoom]);
  const toggleZoom = () => {
    const v = viewport.current;
    if (v) setZoom(zoom ? null : {width:v.clientWidth,height:v.clientHeight});
  };
  const photos = [before, after];
  const states = ["Before","After"];
  const switcher = (
    <div role="group" aria-label="Compare treatment photos" className="inline-flex rounded-full border border-divider bg-background p-1 text-sm">
      {states.map((s,i)=><button type="button" key={s} onClick={()=>select(i)} aria-pressed={i===index}
        className={`rounded-full px-3 sm:px-5 py-2.5 transition-colors ${i===index?"bg-navy text-white":"text-navy"}`}>{s}</button>)}
    </div>
  );
  const photoName = (i:number) => states[i] + (subject ? " "+subject : portrait ? " veneers and crowns" : " veneer treatment");
  const enlarge = (i:number) => { select(i); dialog.current?.showModal(); };
  return <figure className="font-body">
    {portrait ? <div className="grid grid-cols-2 items-start gap-2 md:gap-4">
      {photos.map((src,i)=><button type="button" key={src} onClick={()=>enlarge(i)} aria-label={"Enlarge photo " + photoName(i)}
        className="group text-left text-navy">
        <img src={src} alt={photoName(i)} loading={subject?"lazy":"eager"} fetchPriority={subject?"auto":"high"} className="w-full object-contain rounded-sm"/>
        <span className="flex items-center justify-between py-3 text-sm">{states[i]}<Maximize2 size={16} aria-hidden className="motion-safe:transition-transform group-hover:scale-110"/></span>
      </button>)}
    </div> : <>
      <button type="button" onClick={()=>enlarge(index)} className="block w-full" aria-label={"Enlarge photo " + photoName(index)}>
        <img src={photos[index]} alt={photoName(index)} loading="lazy" className="w-full rounded-sm object-contain"/>
      </button>
      <div className="flex items-center justify-between pt-4">{switcher}
        <button type="button" onClick={()=>enlarge(index)} className="flex min-h-11 items-center gap-2 text-sm text-navy"><Maximize2 size={15}/>Enlarge</button>
      </div>
    </>}
    <figcaption className="mt-2 text-sm leading-relaxed text-charcoal-light">{label}</figcaption>
    <dialog ref={dialog} aria-label="Enlarged treatment photos"
      className="m-auto w-fit max-w-[98vw] max-h-[98dvh] bg-background p-2 backdrop:bg-black/85 sm:p-4"
      onClose={()=>setZoom(null)}
      onKeyDown={e=>{if(e.target===viewport.current)return; if(e.key==="ArrowLeft")select(0); if(e.key==="ArrowRight")select(1)}}>
      <div className="mb-2 flex items-center justify-between gap-1">{switcher}
        <button type="button" className="min-h-11 px-2 text-sm text-navy" aria-label="Double magnification" aria-pressed={!!zoom} onClick={toggleZoom}>{zoom?"Fit":"2×"}</button>
        <button type="button" aria-label="Close photos" onClick={()=>dialog.current?.close()} className="grid size-12 place-items-center text-navy"><X/></button>
      </div>
      <div ref={viewport} style={zoom||undefined} className="mx-auto max-h-[calc(96dvh-6rem)] max-w-[90vw] overflow-auto overscroll-contain"
        tabIndex={zoom?0:undefined} role="region" aria-label="Photo detail">
        <img src={photos[index]} className={zoom ? "w-[200%] max-w-none" : "mx-auto max-h-[calc(96dvh-6rem)] max-w-[90vw] object-contain"} alt={photoName(index)}/>
      </div>
    </dialog>
  </figure>
}

