export default function Experience(){
const jobs = [
  {
    company: "Synergy Resources",
    title: "Full-Stack / Frontend Developer",
    period: "2024 – Present",
    bullets: [
      "Redesigned Global Credit Dashboard from 12 legacy modules to 6 pages, improving clarity and navigation.",
      "Built reusable React components (chips, accordions, stat cards) and integrated charts.",
      "Elevated performance and accessibility; created motion guidelines and design tokens."
    ]
  },
  {
    company: "Wulooj",
    title: "Frontend Engineer (Contract)",
    period: "2023 – 2024",
    bullets: [
      "Delivered production site from scratch with Bootstrap and custom components.",
      "Optimized SEO and responsiveness across devices; collaborated with stakeholders."
    ]
  },
  {
    company: "Fonezela Pvt Ltd",
    title: "Web Designer",
    period: "2021 – 2022",
    bullets: [
      "Designed and developed 20+ responsive e-commerce and business websites using HTML, CSS, JavaScript, and Bootstrap.",
      "Integrated REST APIs and CMS templates to deliver seamless user experiences.",
      "Collaborated with backend developers for API connectivity and performance optimization."
    ]
  },
  {
    company: "OAB Solutions",
    title: "UI/UX Designer (Internship)",
    period: "2020 – 2021",
    bullets: [
      "Created wireframes and prototypes using Figma and Adobe XD.",
      "Conducted usability research and contributed to responsive, accessible web designs.",
      "Supported design-to-development handoff ensuring consistency across platforms."
    ]
  }
];


  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="fw-bold mb-4">Experience</h2>
        <div className="row g-4">
          {jobs.map((j, i)=>(
            <div className="col-md-6" key={i}>
              <div className="card-neo p-4 h-100">
                <div className="d-flex justify-content-between">
                  <h5 className="mb-1">{j.company}</h5>
                  <span className="soft">{j.period}</span>
                </div>
                <div className="soft mb-2">{j.title}</div>
                <ul className="mb-0">
                  {j.bullets.map((b, k)=>(<li key={k}>{b}</li>))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
