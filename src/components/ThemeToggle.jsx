import { useEffect, useState } from "react";

export default function ThemeToggle(){
  const [mode, setMode] = useState(() => localStorage.getItem("mode") || "dark");
  useEffect(()=>{
    document.documentElement.dataset.theme = mode;
    localStorage.setItem("mode", mode);
  }, [mode]);

  return (
    <button
      className="btn btn-sm"
      onClick={()=> setMode(m => m === "dark" ? "light" : "dark")}
      title="Toggle theme"
      style={{border:"1px solid rgba(255,255,255,.15)", color:"var(--fg)"}}
    >
      {mode === "dark" ? "Light" : "Dark"} mode
    </button>
  );
}
