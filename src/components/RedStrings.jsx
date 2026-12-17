import { useEffect, useRef, useState } from "react";
const CONNECTIONS = [
  { from: 'flip-clock', to: 'coffee-mug', label: 'NIGHT SHIFT' },
  { from: 'coffee-mug', to: 'dossier-card', label: 'CASE NOTES' },
  { from: 'coffee-mug', to: 'folder-forensic-lens', label: 'TRACE EVIDENCE' },
  { from: "profile-card", to: "flip-clock", label: "SUBJECT TIMELINE" },
  { from: "dossier-card", to: "flip-clock", label: "CASE ALIBI" },
  { from: "flip-clock", to: "folder-forensic-lens", label: "TIMELINE RECONSTRUCTION" },
  { from: "flip-clock", to: "skill-cybersecurity", label: "INCIDENT TIME" },
  { from: "folder-quarantine", to: "skill-cybersecurity", label: "SANDBOX VERDICT" },
  { from: "folder-authenti-hire", to: "skill-languages", label: "SCAM CLASSIFIER" },
  { from: "folder-mernverse-os", to: "skill-frameworks", label: "SIMULATION" },
  { from: "folder-prompt-shield", to: "skill-cybersecurity", label: "AI SHIELD" },
  { from: "folder-threat-scope", to: "skill-concepts", label: "ATTACK PATH" },
  { from: "folder-brainsparkz", to: "skill-languages", label: "GAMIFIED" },
  { from: "certifications-stack", to: "evidence-board", label: "VERIFIED" },
  { from: "contact-note", to: "profile-card", label: "LINK" },
];


export default function RedStrings() {
  const svg = useRef(null);
  const [paths, setPaths] = useState([]);
  useEffect(() => {
    let frame, last = "";
    const anchor = id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const pin = el.querySelector("[data-thread-anchor], .push-pin");
      const r = (pin || el).getBoundingClientRect();
      const base = svg.current.getBoundingClientRect();
      return { x: r.left + r.width / 2 - base.left, y: r.top + (pin ? r.height / 2 : 5) - base.top };
    };
    const update = () => {
      if (!svg.current) return;
      const next = CONNECTIONS.flatMap(({from,to,label}) => {
        const a = anchor(from), b = anchor(to);
        if (!a || !b) return [];
        const sag = Math.min(42, Math.hypot(b.x-a.x,b.y-a.y)*.07);
        return [{from,to,label,a,b,d:`M ${a.x} ${a.y} Q ${(a.x+b.x)/2} ${(a.y+b.y)/2+sag} ${b.x} ${b.y}`}];
      });
      const signature = JSON.stringify(next);
      if (signature !== last) { last = signature; setPaths(next); }
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(svg.current);
    const board = svg.current.closest(".cork-texture");
    board?.addEventListener("pointerover",schedule);
    board?.addEventListener("pointerout",schedule);
    window.addEventListener("resize",schedule);
    const timer = setInterval(update, 120);
    update();
    return () => { clearInterval(timer); cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("resize",schedule); board?.removeEventListener("pointerover",schedule); board?.removeEventListener("pointerout",schedule); };
  }, []);
  return <svg ref={svg} aria-hidden="true" className="investigation-threads" style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"}}>
    {paths.map(({d,from,to},i)=><g key={from+to} className="thread-strand" style={{animationDelay:`${i*65}ms`}}>
      <path d={d} fill="none" stroke="#1b0805" strokeWidth="4" opacity=".65" transform="translate(2 3)" />
      <path d={d} fill="none" stroke="#8d171a" strokeWidth="2.5" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#e65d47" strokeWidth=".8" strokeDasharray="2 2" opacity=".8" />
    </g>)}
  </svg>;
}
