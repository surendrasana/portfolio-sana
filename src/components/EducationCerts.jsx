export default function EducationCerts(){
  const edu = [
    { title:"B.Tech — Computer Science", org:"(Your University)", year:"20XX" },
  ];
  const certs = [
    { title:"(Your Certification)", org:"Issuer", year:"20XX" },
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="fw-bold mb-4">Education & Certifications</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card-neo p-4 h-100">
              <h6 className="mb-3">Education</h6>
              <ul className="mb-0">
                {edu.map((e,i)=>(<li key={i}><strong>{e.title}</strong> — {e.org} <span className="soft">({e.year})</span></li>))}
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card-neo p-4 h-100">
              <h6 className="mb-3">Certifications</h6>
              <ul className="mb-0">
                {certs.map((c,i)=>(<li key={i}><strong>{c.title}</strong> — {c.org} <span className="soft">({c.year})</span></li>))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
