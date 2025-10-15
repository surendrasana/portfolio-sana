import { useState } from "react";
import { motion } from "framer-motion";

const data = [
  {
    title: "Global Credit Dashboard",
    blurb: "6-page fintech UI redesign with charts, chips, and accordions.",
    link: "/case-study",
    tags: ["React","Bootstrap","Charts"],
    images: ["/images/proj1.jpg","/images/proj2.jpg","/images/proj3.jpg"]
  },
  {
    title: "Wulooj (Live)",
    blurb: "Omni-channel platform—built from scratch to production.",
    link: "/case-study/wulooj",
    tags: ["React","Bootstrap","SEO"],
    images: ["/images/proj2.jpg","/images/proj3.jpg"]
  },
  {
    title: "Previous Portfolio (Vercel)",
    blurb: "Older design; upgrading to motion-first version.",
    link: "https://surendra-portfoilo.vercel.app/",
    tags: ["HTML","CSS","JS"],
    images: ["/images/proj3.jpg"]
  }
];

function Gallery({images}){
  const [i, setI] = useState(0);
  const next = () => setI((i+1) % images.length);
  const prev = () => setI((i-1+images.length) % images.length);
  return (
    <div className="text-center">
      <img src={images[i]} alt="" style={{maxWidth:"100%", borderRadius:12}} loading="lazy"/>
      {images.length>1 && (
        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-sm btn-outline-light" onClick={prev}>‹ Prev</button>
          <button className="btn btn-sm btn-outline-light" onClick={next}>Next ›</button>
        </div>
      )}
    </div>
  );
}

export default function Projects(){
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState(null);

  const openModal = (p) => { setProject(p); setOpen(true); };
  const closeModal = () => { setOpen(false); setProject(null); };

  return (
    <section id="work" className="section">
      <div className="container">
        <h2 className="fw-bold mb-4">Selected <span className="accent">work</span></h2>
        <div className="row g-4">
          {data.map((p, i)=>(
            <div className="col-md-6 col-lg-4" key={i}>
              <motion.div
                className="card-neo p-4 h-100"
                initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}}
                whileHover={{y:-3, scale:1.01}}
              >
                <h5 className="mb-2">{p.title}</h5>
                <p className="soft mb-3">{p.blurb}</p>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="d-flex gap-2">
                  <a className="btn btn-sm btn-outline-light" href={p.link} target={p.link.startsWith("http")?"_blank":undefined} rel="noreferrer">Open</a>
                  <button className="btn btn-sm btn-light" onClick={()=>openModal(p)}>View details</button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {open && project && (
          <div className="modal d-block" tabIndex="-1" role="dialog" onClick={closeModal} style={{background:"rgba(0,0,0,.6)"}}>
            <div className="modal-dialog modal-lg modal-dialog-centered" role="document" onClick={(e)=>e.stopPropagation()}>
              <div className="modal-content" style={{background:"#0b0c10", color:"#e6e6e6", border:"1px solid rgba(255,255,255,.1)"}}>
                <div className="modal-header">
                  <h5 className="modal-title">{project.title}</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={closeModal} aria-label="Close"></button>
                </div>
                <div className="modal-body">
                  <Gallery images={project.images}/>
                </div>
                <div className="modal-footer">
                  <a className="btn btn-sm btn-outline-light" href={project.link} target={project.link.startsWith("http")?"_blank":undefined} rel="noreferrer">Open project</a>
                  <button className="btn btn-sm btn-light" onClick={closeModal}>Close</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
