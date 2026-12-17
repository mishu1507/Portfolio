import { useState, useEffect, useRef } from "react";
import { MotionConfig, motion, AnimatePresence, useReducedMotion } from "framer-motion";
import ProfileCard from "./ProfileCard";
import ManilaFolder from "./ManilaFolder";
import EvidenceBoard from "./EvidenceBoard";
import CertificationsStack from "./CertificationsStack";
import ContactNote from "./ContactNote";
import DossierCard from "./DossierCard";
import FlipClock from "./FlipClock";
import RedStrings from "./RedStrings";
import ForensicProps from "./ForensicProps";
import CognitivePillars from "./CognitivePillars";
import { projects } from "../data/projects";

const rooms = {subject:"Subject dossier",cases:"Project archive",arsenal:"Field notebook",credentials:"Credentials",contact:"Contact"};
const spring = {type:"spring",stiffness:145,damping:22,mass:1.1};
function Cabinet({open,onOpen}) {
  return <motion.button type="button" className="physical-cabinet" onClick={onOpen} aria-expanded={open} aria-label="Open project archive" whileHover={{y:-3}} whileTap={{scale:.985}}>
    <span className="cabinet-top"/><span className="cabinet-title">EVIDENCE ARCHIVE</span>
    <span className="cabinet-cavity"><span className="cabinet-files">{projects.slice(0,6).map((p,i)=><motion.span key={p.id} className="cabinet-file" style={{"--file-i":i}} animate={{y:open?-13:0,rotate:open?(i-2)*1.8:0}} transition={{...spring,delay:open?.04*i:0}}>{p.caseNo}</motion.span>)}</span></span>
    <motion.span className="cabinet-drawer" animate={{y:open?46:0,scale:open?1.045:1}} transition={spring}><span className="drawer-label">01 / CASE FILES</span><span className="drawer-handle"/><span className="drawer-lock"/></motion.span>
    <span className="cabinet-bottom"><span className="drawer-label">INDEX / {projects.length} RECORDS</span><span className="drawer-handle"/></span>
    <span className="object-caption">Open project archive <b>↗</b></span>
  </motion.button>;
}
export default function CorkBoard(){
  const [view,setView]=useState(null);
  const [openFolder,setOpenFolder]=useState(null);
  const [query,setQuery]=useState("");
  const [lamp,setLamp]=useState(true);
  const [threads,setThreads]=useState(true);
  const [hover,setHover]=useState(null);
  const [opening,setOpening]=useState(false);
  const room=useRef(null), timer=useRef(null), previousFocus=useRef(null), panel=useRef(null);
  const reduce=useReducedMotion();
  const visible=projects.filter(p=>[p.name,p.caseNo,p.status,...p.tech].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  function go(next){
    clearTimeout(timer.current);previousFocus.current=document.activeElement;
    if(next==="cases"&&!reduce){setOpening(true);timer.current=setTimeout(()=>{setView(next);setOpening(false)},480);}
    else {setOpening(false);setView(next)}
    setOpenFolder(null);setQuery("");
  }
  function back(){clearTimeout(timer.current);setOpening(false);setOpenFolder(null);setView(null);requestAnimationFrame(()=>previousFocus.current?.focus());}
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  useEffect(()=>{if(view)panel.current?.focus()},[view]);
  useEffect(()=>{const key=e=>{if(e.key==="Escape"){if(openFolder)setOpenFolder(null);else if(view||opening)back();}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[view,openFolder,opening]);
  function move(e){if(reduce||e.pointerType!=="mouse"||!room.current)return;const r=room.current.getBoundingClientRect();room.current.style.setProperty("--light-x",e.clientX-r.left+"px");room.current.style.setProperty("--light-y",e.clientY-r.top+"px");room.current.style.setProperty("--pointer-light-opacity","1");}
  return <MotionConfig reducedMotion="user"><main className="investigation-room">
    <header className="room-header"><button className="room-brand" onClick={back}>AB <span> / INVESTIGATION ROOM</span></button><nav aria-label="Quick access">{Object.entries(rooms).map(([id,label])=><button key={id} aria-current={view===id?"page":undefined} onClick={()=>go(id)}>{label}</button>)}</nav><div className="room-switches"><button aria-pressed={threads} onClick={()=>setThreads(x=>!x)}>Threads</button><button aria-pressed={lamp} onClick={()=>setLamp(x=>!x)}>Lamp</button></div></header>
    <div ref={room} onPointerMove={move} onPointerLeave={()=>room.current?.style.setProperty("--pointer-light-opacity","0")} className={"room-stage "+(lamp?"lamp-on":"lamp-off")}>
      <div className="room-wall"/><div className="room-window" aria-hidden="true"><div className="rain-glass"/><div className="window-cross"/></div>
      <button className="hanging-lamp" aria-label={lamp?"Switch lamp off":"Switch lamp on"} aria-pressed={lamp} onClick={()=>setLamp(x=>!x)}><span className="lamp-wire"/><span className="lamp-shade"/><span className="lamp-bulb"/></button>
      <div className="room-atmosphere" aria-hidden="true"><div className="room-beam"/><div className="room-ambient"/><div className="room-pointer-light"/><div className="room-dust">{Array.from({length:22},(_,i)=><i key={i} style={{"--dust-x":(i*37%100)+"%","--dust-y":(i*23%100)+"%","--dust-delay":-i*1.17+"s","--dust-duration":12+i%7+"s"}}/>)}</div></div>
      <div className="room-composition">
        <motion.section className="room-board cork-texture cinematic-board" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
          <div className="room-board-heading"><span><i className="case-led"/> ACTIVE INVESTIGATION</span><span>CYB / 2026</span></div>
          <div className="room-board-grid"><div className="room-identity"><div className="case-eyebrow">SUBJECT / 001</div><h1>Aditi<br/>Borkar<span>.</span></h1><p>Cybersecurity · Digital forensics · Systems engineering</p><button className="room-paper-button" onClick={()=>go("subject")}>Read subject dossier ↗</button><button className="room-text-link" onClick={()=>go("cases")}>Explore {projects.length} case files →</button></div><div className="room-pinned"><ProfileCard/><DossierCard/></div></div>
          {threads&&<RedStrings activeEvidence={hover}/>}
        </motion.section>
        <motion.aside className="room-cabinet-zone" initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{duration:.65,delay:.12}}><span className="room-zone-label">02 / CLASSIFIED RECORDS</span><Cabinet open={opening||view==="cases"} onOpen={()=>go("cases")}/></motion.aside>
        <div className="room-desk"><div className="desk-surface"/><div className="desk-props"><FlipClock/><ForensicProps/></div>
          <motion.button className="desk-notebook" onClick={()=>go("arsenal")} whileHover={{rotate:-3,y:-6}} whileTap={{scale:.98}}><span>FIELD NOTES</span><strong>Skills &amp;<br/>methodology</strong><small>OPEN NOTEBOOK ↗</small></motion.button>
          <motion.button className="desk-credentials" onClick={()=>go("credentials")} whileHover={{rotate:2,y:-6}}><span>VERIFIED RECORDS</span><strong>Credentials</strong><small>REVIEW STACK ↗</small></motion.button>
          <motion.button className="desk-contact" onClick={()=>go("contact")} whileHover={{y:-5,rotate:0}}><span>SECURE CHANNEL</span><strong>Contact</strong><small>GET IN TOUCH ↗</small></motion.button>
        </div>
      </div>
      <div className="room-status"><span>FIELD OFFICE / INTERACTIVE PORTFOLIO</span><span>SELECT AN OBJECT TO INVESTIGATE</span></div>
    </div>
    <AnimatePresence mode="wait">{view&&<motion.div key={view} className="room-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.section ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={rooms[view]} className="room-detail" initial={{opacity:0,scale:.94,y:24}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.96,y:15}} transition={spring}>
      <header className="detail-header"><button onClick={back}>← Back to room</button><span>FIELD OFFICE / {rooms[view].toUpperCase()}</span><button onClick={back} aria-label="Close">✕</button></header>
      <div className="detail-content">
      {view==="cases"&&<><div className="detail-heading"><div><span className="case-eyebrow">CLASSIFIED ARCHIVE</span><h2>Case files</h2><p>Select a folder to examine the investigation.</p></div><label className="case-search"><span>SEARCH RECORDS</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Project or technology…"/></label></div><div className="archive-count">{visible.length} / {projects.length} RECORDS</div><div className="case-grid">{visible.map((p,i)=><motion.div className="case-slot" key={p.id} initial={{opacity:0,y:25,rotateX:-8}} animate={{opacity:1,y:0,rotateX:0}} transition={{...spring,delay:Math.min(i*.065,.45)}}><ManilaFolder project={p} isOpen={openFolder===p.id} onOpen={setOpenFolder}/></motion.div>)}</div>{!visible.length&&<button className="room-paper-button" onClick={()=>setQuery("")}>No results — clear search</button>}</>}
      {view==="subject"&&<><h2>Subject dossier</h2><div className="detail-papers"><ProfileCard/><DossierCard/></div></>}
      {view==="arsenal"&&<><h2>Field notebook</h2><div className="arsenal-layout"><EvidenceBoard/><CognitivePillars/></div></>}
      {view==="credentials"&&<><h2>Verified credentials</h2><p>Open the original certification stack.</p><div className="detail-papers"><CertificationsStack/></div></>}
      {view==="contact"&&<><h2>Secure channel</h2><div className="detail-papers"><ContactNote/></div></>}
      </div></motion.section></motion.div>}</AnimatePresence>
  </main></MotionConfig>;
}
