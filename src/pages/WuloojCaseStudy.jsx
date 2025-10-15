import { motion } from "framer-motion";

const Section = ({title, children}) => (
  <section className="section">
    <div className="container">
      <motion.h2 className="fw-bold mb-3" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>{title}</motion.h2>
      <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card-neo p-4">
        {children}
      </motion.div>
    </div>
  </section>
);

export default function WuloojCaseStudy(){
  return (
    <main>
      <header className="section">
        <div className="container">
          <motion.h1 className="hero-giant fw-800" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}>
            Wulooj — From Scratch to Live
          </motion.h1>
          <p className="soft mt-2">Built a production website end-to-end with responsive Bootstrap components, SEO foundations, and stakeholder collaboration.</p>
          <div className="d-flex flex-wrap gap-2 mt-3">
            {["Bootstrap","Responsive","SEO","Performance","Stakeholder Collab"].map(s=>(<span key={s} className="chip">{s}</span>))}
          </div>
          <div className="mt-3">
            <a className="link" href="https://www.wulooj.com/en/home" target="_blank" rel="noreferrer">Live site →</a>
          </div>
        </div>
      </header>

      <Section title="Overview">
        <p>Wulooj is an omni‑channel platform site delivered from zero to production. I owned layout, components, responsiveness, and polish across pages.</p>
      </Section>

      <Section title="My Role">
        <ul>
          <li>Modeled the IA and component library; wrote maintainable Bootstrap markup and utility CSS.</li>
          <li>Implemented mobile‑first responsive behavior and accessibility basics.</li>
          <li>Optimized content structure and metadata for better SEO.</li>
          <li>Collaborated with stakeholders for scope and iteration.</li>
        </ul>
      </Section>

      <Section title="Architecture & Tech">
        <p>Bootstrap 5, semantic HTML, modular partials, image optimization, and a deployment workflow suitable for CDN hosting.</p>
      </Section>

      <Section title="Performance & SEO">
        <ul>
          <li>Compressed hero images and inlined critical styles where appropriate.</li>
          <li>Consistent Head tags, meta description, and Open Graph basics.</li>
        </ul>
      </Section>

      <Section title="Outcomes">
        <ul>
          <li>Shipped on time with a clean, maintainable codebase.</li>
          <li>Solid Lighthouse scores on mobile and desktop (after basic tuning).</li>
        </ul>
      </Section>

      <Section title="Gallery">
        <div className="row g-3">
          <div className="col-md-6"><div className="card-neo p-3">Homepage hero (screenshot placeholder)</div></div>
          <div className="col-md-6"><div className="card-neo p-3">Feature section (screenshot placeholder)</div></div>
        </div>
      </Section>
    </main>
  );
}
