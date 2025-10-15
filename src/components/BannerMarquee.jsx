import Marquee from "react-fast-marquee";

export default function BannerMarquee(){
  return (
    <div style={{borderTop:"1px solid rgba(255,255,255,.06)", borderBottom:"1px solid rgba(255,255,255,.06)", background:"rgba(255,255,255,.02)"}}>
      <Marquee pauseOnHover gradient={false} speed={40}>
        <span className="mx-4">React</span>
        <span className="mx-4">JavaScript</span>
        <span className="mx-4">Bootstrap</span>
        <span className="mx-4">UI/UX</span>
        <span className="mx-4">Framer Motion</span>
        <span className="mx-4">Responsive Design</span>
        <span className="mx-4">Fintech Dashboards</span>
        <span className="mx-4">Accessibility</span>
        <span className="mx-4">Performance</span>
        <span className="mx-4">React</span>
      </Marquee>
    </div>
  );
}
