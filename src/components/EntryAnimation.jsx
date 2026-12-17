import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
export default function EntryAnimation({onComplete}) {
  const reduce = useReducedMotion();
  useEffect(()=>{
    const timer=setTimeout(onComplete,reduce?0:2450);
    return ()=>clearTimeout(timer);
  },[onComplete,reduce]);
  return <motion.div className="archive-entry" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:.45}}>
    <motion.div className="entry-document" initial={{opacity:0,y:50,rotate:-3}} animate={{opacity:1,y:0,rotate:0}} transition={{duration:.65}}>
      <div className="entry-kicker">PERSONAL INTELLIGENCE ARCHIVE / 2026</div>
      <motion.div className="entry-stamp" initial={{opacity:0,scale:1.6,rotate:-18}} animate={{opacity:1,scale:1,rotate:-7}} transition={{delay:.5,type:"spring",stiffness:300,damping:20}}>DECLASSIFIED</motion.div>
      <h1>Case file:<br/>Aditi Borkar</h1>
      <div className="entry-kicker">CYBERSECURITY • FORENSICS • SYSTEMS</div>
      <div className="entry-progress"><motion.span initial={{width:0}} animate={{width:"100%"}} transition={{duration:2.1,ease:"linear"}}/></div>
      <span className="entry-kicker">RETRIEVING EVIDENCE</span>
    </motion.div>
    <button className="entry-skip" onClick={onComplete}>Enter archive →</button>
  </motion.div>;
}
