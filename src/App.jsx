import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { Suspense, lazy } from "react";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";

const Home = lazy(()=> import("./pages/Home.jsx"));
const CaseStudy = lazy(()=> import("./pages/CaseStudy.jsx"));
  const WuloojCaseStudy = lazy(()=> import("./pages/WuloojCaseStudy.jsx"));
const Blog = lazy(()=> import("./pages/Blog.jsx"));


export default function App(){
  useEffect(() => {
    const bar = document.querySelector(".progress-bar");
    const onScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      if (bar) bar.style.width = progress + "%";
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <BrowserRouter>
      <div className="progress-container"><div className="progress-bar"/></div>
      <NavBar/>
      <Suspense fallback={<div className="container py-5">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/case-study" element={<CaseStudy/>} />
          <Route path="/case-study/wulooj" element={<WuloojCaseStudy/>} />
          <Route path="/blog" element={<Blog/>} />
        </Routes>
      </Suspense>
      <Footer/>
    </BrowserRouter>
  );
}
