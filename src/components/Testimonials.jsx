export default function Testimonials(){
  const quotes = [
    {name:"Project Lead", text:"Surendra brings polish and performance together—our dashboard finally 'feels' premium."},
    {name:"Client", text:"Clean design, fast delivery, and great communication. Would hire again."}
  ];
  return (
    <section className="section">
      <div className="container">
        <h2 className="fw-bold mb-4">What people say</h2>
        <div className="row g-4">
          {quotes.map((q,i)=>(
            <div className="col-md-6" key={i}>
              <div className="card-neo p-4 h-100">
                <p className="mb-3">“{q.text}”</p>
                <div className="soft">— {q.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
