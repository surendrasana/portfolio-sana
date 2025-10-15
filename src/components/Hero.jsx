import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import ChangingBanner from "./ChangingBanner.jsx";

export default function Hero(){
  // Force your PNG as default; fall back to placeholder if it fails
  const [imgSrc, setImgSrc] = useState("/images/profile.png");
  const blobRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(()=>{
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = blobRef.current;
    const card = cardRef.current;

    const tl = el ? gsap.timeline({ repeat: -1, yoyo: true })
      .to(el, { x: 20, y: -10, duration: 6, ease: "sine.inOut" })
      .to(el, { x: -10, y: 10, duration: 6, ease: "sine.inOut" }) : null;

    const onMove = (e) => {
      if (!card) return;
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width/2)) / r.width;
      const dy = (e.clientY - (r.top  + r.height/2)) / r.height;
      card.style.transform = `rotateX(${(-dy*6).toFixed(2)}deg) rotateY(${(dx*6).toFixed(2)}deg)`;
    };
    const onLeave = () => { if (card) card.style.transform = "rotateX(0deg) rotateY(0deg)"; };

    card?.addEventListener("mousemove", onMove);
    card?.addEventListener("mouseleave", onLeave);

    return () => {
      card?.removeEventListener("mousemove", onMove);
      card?.removeEventListener("mouseleave", onLeave);
      tl?.kill();
    };
  }, []);

  // If the PNG isn't found, gracefully fall back
  useEffect(()=>{
    const img = new Image();
    img.onerror = () => setImgSrc("/images/portrait-placeholder.jpg");
    img.src = "/images/profile.png";
  }, []);

  return (
    <header className="section position-relative">
      <div ref={blobRef} aria-hidden="true" style={{position:"absolute", right:"-80px", top:"-40px", width:"260px", height:"260px", borderRadius:"50%", filter:"blur(40px)", background:"radial-gradient(closest-side, var(--accent), transparent)"}}/>
      <a id="main" />
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7">
            <motion.h1 className="hero-giant fw-800" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
              Hi, I’m <span className="accent">Surendra</span> crafting <span className="accent">fast</span>, modern interfaces that feel alive.
            </motion.h1>

            <div className="mt-4"><ChangingBanner/></div>

            <p className="mt-4 soft">
              I build responsive, accessible, and high-performance web apps with React, JavaScript, and Bootstrap.
              I love turning complex data into clean, elegant UI.
            </p>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <span className="chip">HTML</span><span className="chip">CSS</span><span className="chip">Bootstrap</span>
              <span className="chip">JavaScript</span><span className="chip">React</span>
              <a className="chip link" href="https://github.com/surendrasana" target="_blank" rel="noreferrer">GitHub →</a>
              <a className="chip link" href="https://www.linkedin.com/in/surendra19/" target="_blank" rel="noreferrer">LinkedIn →</a>
            </div>
          </div>

          <div className="col-lg-5">
            <motion.div ref={cardRef} className="card-neo p-3 shadow-soft"
              initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} transition={{duration:0.6, delay:0.1}}
              style={{borderRadius:24, transformStyle:"preserve-3d"}}
            >
              <div style={{position:"relative"}}>
                <div aria-hidden="true" style={{position:"absolute", inset:"-10px", borderRadius:20,
                  background:"conic-gradient(from 0deg, var(--accent), #4fd1c5, var(--accent))",
                  filter:"blur(14px)", opacity:.45}}/>
                <img
                  src={imgSrc}
                  alt="Surendra profile"
                  style={{width:"100%", aspectRatio:"4/5", objectFit:"cover", borderRadius:16, position:"relative"}}
                  loading="lazy"
                />
              </div>
              <div className="d-flex justify-content-between mt-3">
                <span className="soft">Based in</span><span className="fw-semibold">Texas, USA</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
}
