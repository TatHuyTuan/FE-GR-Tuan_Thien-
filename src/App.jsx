import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import UniversityIntro from "./components/UniversityIntro/UniversityIntro";
import CampusNews from "./components/CampusNews/CampusNews";
import Admissions from "./components/Admissions/Admissions";
import Accreditation from "./components/Accreditation/Accreditation";
import Events from "./components/Events/Events";
import Videos from "./components/Videos/Videos";
import DigitalEducation from "./components/DigitalEducation/DigitalEducation";
import Footer from "./components/Footer/Footer";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <UniversityIntro />
        <CampusNews />
        <Admissions />
        <Accreditation />
        <Events />
        <Videos />
        <DigitalEducation />
      </main>
      <Footer />
    </>
  );
}
