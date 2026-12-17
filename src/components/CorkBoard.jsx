import { useState, useCallback, useEffect, useRef } from "react";
import { MotionConfig, motion } from "framer-motion";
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

const sections = [["subject","Subject"],["cases","Case files"],["arsenal","Arsenal"],["credentials","Credentials"],["contact","Contact"]];
export default function CorkBoard() {
  const [openFolder,setOpenFolder] = useState(null);
  const [query,setQuery] = useState("");
  const [threads,setThreads] = useState(true);
  const [lamp,setLamp] = useState(true);
  const room = useRef(null);
  const [activeEvidence,setActiveEvidence] = useState(null);
  const moveLight = e => {
    if(e.pointerType !== "mouse" || !room.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r=room.current.getBoundingClientRect();
    room.current.style.setProperty("--light-x", (e.clientX-r.left)+"px");
    room.current.style.setProperty("--light-y", (e.clientY-r.top)+"px");
    room.current.style.setProperty("--pointer-light-opacity", "1");
  };
  const leaveLight = () => room.current?.style.setProperty("--pointer-light-opacity","0");
  const open = useCallback(id=>setOpenFolder(id),[]);
  useEffect(()=>{
    const key=e=>{if(e.key==="Escape")setOpenFolder(null)};
    window.addEventListener("keydown",key);
    return ()=>window.removeEventListener("keydown",key);
  },[]);
  const visible = projects.filter(p=>[p.name,p.caseNo,p.status,...p.tech].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const jump=id=>document.getElementById(id)?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  return <MotionConfig reducedMotion="user">
    <main className="cork-board-scroll redesigned-room">
      <header className="case-toolbar">
        <a className="case-brand" href="#subject" onClick={e=>{e.preventDefault();jump("subject")}}><span className="case-mark">AB</span><span>FIELD NOTES <small>CYB / 2026</small></span></a>
        <nav aria-label="Portfolio sections">{sections.map(([id,label])=><button key={id} onClick={()=>jump(id)}>{label}</button>)}</nav>
        <div className="case-controls"><button aria-pressed={threads} onClick={()=>setThreads(v=>!v)}>Threads {threads?"ON":"OFF"}</button><button aria-pressed={lamp} onClick={()=>setLamp(v=>!v)}>Lamp {lamp?"ON":"OFF"}</button></div>
      </header>
      <div ref={room} onPointerMove={moveLight} onPointerLeave={leaveLight} className={"cork-texture cinematic-board reimagined-board "+(lamp?"lamp-on":"lamp-off")}>
        <div className="investigation-light" aria-hidden="true"/>
        <div className="room-atmosphere" aria-hidden="true"><div className="room-beam"/><div className="room-ambient"/><div className="room-pointer-light"/><div className="room-dust">{Array.from({length:16},(_,i)=><i key={i} style={{"--dust-x":((i*37+13)%100)+"%","--dust-y":((i*23+9)%100)+"%","--dust-delay":(-i*1.17)+"s","--dust-duration":(12+i%7)+"s"}}/>)}</div></div>
        {threads&&<RedStrings activeEvidence={activeEvidence}/>}
        <section id="subject" className="case-hero">
          <motion.div className="case-intro" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:[.22,1,.36,1]}}>
            <div className="case-eyebrow"><span className="case-led"/> ACTIVE INVESTIGATION / PERSONAL ARCHIVE</div>
            <h1>Aditi Borkar<span>.</span></h1>
            <p className="case-subtitle">Cybersecurity · Digital forensics · Systems engineering</p>
            <p>Every system leaves a trace. My work explores how systems operate, how they fail, and how to defend them.</p>
            <button className="case-primary" onClick={()=>jump("cases")}>Explore the evidence <span aria-hidden="true">↓</span></button>
            <div className="case-index"><span>{String(projects.length).padStart(2,"0")} CASE FILES</span><span>PERSONAL DOSSIER</span></div>
          </motion.div>
          <div className="subject-column"><div className="subject-papers"><ProfileCard/><DossierCard/></div>
          <aside className="prop-shelf" aria-label="Investigation room props"><span className="shelf-label">FIELD DESK / LOCAL TIME</span><FlipClock/><ForensicProps/><div className="shelf-edge"/></aside></div>
        </section>
        <section id="cases" className="case-section">
          <div className="section-heading"><div><span className="case-eyebrow">01 / PROJECT ARCHIVE</span><h2>Evidence files</h2><p>Open a folder to examine the problem, architecture and findings.</p></div><label className="case-search"><span>SEARCH THE ARCHIVE</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Project, technology, case ID…" type="search"/></label></div>
          <div className="archive-count" aria-live="polite">{visible.length} / {projects.length} FILES</div><div className="case-grid">{visible.map((project,i)=><motion.div className="case-slot" key={project.id} style={{"--case-order":i}} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.48,delay:(i%3)*.07}} onHoverStart={()=>setActiveEvidence("folder-"+project.id)} onHoverEnd={()=>setActiveEvidence(null)} onFocus={()=>setActiveEvidence("folder-"+project.id)} onBlur={()=>setActiveEvidence(null)}><ManilaFolder project={project} isOpen={openFolder===project.id} onOpen={open}/></motion.div>)}</div>
          {!visible.length&&<p className="case-empty">No matching evidence. <button onClick={()=>setQuery("")}>Clear search</button></p>}
        </section>
        <section id="arsenal" className="case-section"><div className="section-heading"><div><span className="case-eyebrow">02 / TECHNICAL INTELLIGENCE</span><h2>Skills &amp; methodology</h2></div></div><div className="arsenal-layout"><EvidenceBoard/><CognitivePillars/></div></section>
        <section id="credentials" className="case-section"><div className="section-heading"><div><span className="case-eyebrow">03 / VERIFIED RECORDS</span><h2>Credentials</h2></div></div><div className="credential-layout"><div className="case-note"><span className="case-eyebrow">CHAIN OF CUSTODY</span><h3>Training &amp; certifications</h3><p>Open the pinned stack to review the original certification records.</p></div><CertificationsStack/></div></section>
        <section id="contact" className="case-section"><div className="section-heading"><div><span className="case-eyebrow">04 / SECURE CHANNEL</span><h2>Get in touch</h2><p>Connect with me about cybersecurity, research and building secure systems.</p></div><ContactNote/></div></section>
        <footer className="case-footer"><span>END OF FILE / ADITI BORKAR</span><button onClick={()=>jump("subject")}>Return to subject ↑</button></footer>
      </div>
    </main>
  </MotionConfig>;
}
