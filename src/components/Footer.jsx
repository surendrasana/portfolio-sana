export default function Footer(){
  return (
    <footer className="py-4">
      <div className="container d-flex justify-content-between align-items-center">
        <span className="soft">© {new Date().getFullYear()} Surendra</span>
        <span className="soft">Built with React, Bootstrap & Framer Motion</span>
      </div>
    </footer>
  );
}
