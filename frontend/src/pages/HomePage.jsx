import React from "react";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Integrations from "@/components/Integrations";
import Contact from "@/components/Contact";

function HomePage() {
  return (
    <div>
      <Hero />
      <Stats />
      <Services />
      <CaseStudies />
      <Integrations />
      <Contact />
    </div>
  );
}

export default HomePage;
