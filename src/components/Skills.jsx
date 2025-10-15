export default function Skills(){
  const groups = [
    {name:"Core", items:["HTML","CSS","Bootstrap","JavaScript","React"]},
    {name:"UI & Motion", items:["Framer Motion","R-Fast-Marquee","GSAP (opt)","Figma","A11y"]},
    {name:"Data & Charts", items:["Chart.js","D3 (opt)","REST APIs"]},
    {name:"Cloud/Tools", items:["Git/GitHub","Vite","Vercel","Netlify"]},
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="fw-bold mb-4">Skills</h2>
        <div className="row g-4">
          {groups.map((g, i)=>(
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="card-neo p-4 h-100">
                <h6 className="mb-3">{g.name}</h6>
                <div className="d-flex flex-wrap gap-2">
                  {g.items.map(it=>(<span key={it} className="chip">{it}</span>))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
