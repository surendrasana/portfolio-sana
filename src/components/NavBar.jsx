import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  {to:"/case-study", label:"Case Study"},
  {to:"/blog", label:"Blog"},
  {to:"/#work", label:"Work"},
  {to:"/#experience", label:"Experience"},
  {to:"/#skills", label:"Skills"},
  {to:"/#about", label:"About"},
  {to:"/#contact", label:"Contact"},
];

export default function NavBar(){
  const [active, setActive] = useState("");

  useEffect(() => {
    const handler = () => {
      // Only track hash sections on home page
      if (location.pathname !== "/") return;
      const anchors = ["#work","#experience","#skills","#about","#contact"];
      const positions = anchors.map(h => {
        const el = document.querySelector(h);
        if(!el) return {id:h, top:Infinity};
        const rect = el.getBoundingClientRect();
        return {id:h, top: Math.abs(rect.top)};
      });
      positions.sort((a,b)=>a.top-b.top);
      setActive(positions[0]?.id || "");
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg sticky-top" style={{background:"rgba(10,11,16,.55)", backdropFilter:"blur(10px)", borderBottom:"1px solid rgba(255,255,255,.06)"}}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/" style={{letterSpacing:".5px"}}>
          <span style={{display:"inline-flex", alignItems:"center", justifyContent:"center", width:36, height:36, borderRadius:12, background:"linear-gradient(135deg, #7c5cff, #4fd1c5)", color:"#0b0c10", fontWeight:800}}>S</span>
          <span>Surendra</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {links.map((l)=>(
              <li className="nav-item" key={l.to}>
                {l.to.startsWith("/#") ? (
                  <a className={`nav-link position-relative ${active===l.to.replace("/","") ? "active" : ""}`} href={l.to.replace("/","")}>
                    {l.label}
                    <span className="position-absolute start-0 end-0" style={{height:2, bottom:-2, background: active===l.to.replace("/","") ? "linear-gradient(90deg, var(--accent), #4fd1c5)" : "transparent", transition:"all .25s"}}/>
                  </a>
                ) : (
                  <NavLink className="nav-link" to={l.to}>{l.label}</NavLink>
                )}
              </li>
            ))}
            <li className="nav-item ms-lg-3 me-2">
              <a className="btn btn-sm" href="/resume/Surendra_S.docx" style={{border:"1px solid rgba(255,255,255,.15)", color:"var(--fg)"}}>
                Download Resume
              </a>
            </li>
            <li className="nav-item">
              <ThemeToggle/>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
