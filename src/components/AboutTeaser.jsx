import { motion } from "framer-motion";

export default function AboutTeaser(){
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-7">
            <h2 className="fw-bold">About <span className="accent">me</span></h2>
            <p className="soft">
              Frontend-first engineer with a passion for motion, micro-interactions, and clean design systems.
              Recently focused on fintech UI and dashboard UX.
            </p>
            <a className="link" href="#contact">View full profile →</a>
          </div>
          <div className="col-lg-5">
            <motion.div
              className="card-neo p-4"
              initial={{opacity:0, y:20}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true}}
            >
              <div className="d-flex flex-wrap gap-2">
                {["React","Bootstrap","TypeScript","Tailwind","Chart.js","Figma","AWS"].map(s=>(
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
