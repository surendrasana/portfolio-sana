import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const phrases = [
  "Full-Stack Developer",
  "Frontend Engineer",
  "Web Designer",
  "UI Innovator"
];

export default function ChangingBanner(){
  const [index, setIndex] = useState(0);

  useEffect(()=>{
    const t = setInterval(()=>{
      setIndex(i => (i + 1) % phrases.length);
    }, 1800);
    return ()=> clearInterval(t);
  },[]);

  return (
    <div className="d-flex align-items-center gap-3">
      <span className="soft">I am a</span>
      <div style={{position:"relative", height:"28px", overflow:"hidden"}}>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={phrases[index]}
            initial={{y:20, opacity:0}}
            animate={{y:0, opacity:1}}
            exit={{y:-20, opacity:0}}
            transition={{type:"spring", stiffness:120, damping:14}}
            className="fw-bold"
            style={{position:"absolute"}}
          >
            {phrases[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
