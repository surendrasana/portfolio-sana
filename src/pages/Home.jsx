import Hero from "../components/Hero.jsx";
import BannerMarquee from "../components/BannerMarquee.jsx";
import Projects from "../components/Projects.jsx";
import Experience from "../components/Experience.jsx";
import Skills from "../components/Skills.jsx";
import EducationCerts from "../components/EducationCerts.jsx";
import Testimonials from "../components/Testimonials.jsx";
import AboutTeaser from "../components/AboutTeaser.jsx";
import ContactCTA from "../components/ContactCTA.jsx";

export default function Home(){
  return (
    <>
      <Hero/>
      <BannerMarquee/>
      <Projects/>
      <Experience/>
      <Skills/>
      <EducationCerts/>
      <Testimonials/>
      <AboutTeaser/>
      <ContactCTA/>
    </>
  );
}
