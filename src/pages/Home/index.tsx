import React from "react";
import styled from "styled-components";

import Hero from "../../components/sections/Hero";
import Services from "../../components/sections/Services";
import CaseStudies from "../../components/sections/CaseStudies";
import ContactForm from "../../components/sections/ContactForm";
import Challenges from "../Challenges";
import Industries from "../../components/sections/Industries";

const Page = styled.main`
  overflow-x: hidden;
`;

const SectionWrap = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
`;

interface HomeProps {
  scrollTo?: string;
}

export default function Home({ scrollTo }: HomeProps) {
  React.useEffect(() => {
    if (!scrollTo) return;
    const el = document.getElementById(scrollTo);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, [scrollTo]);

  return (
    <Page>

      {/* HERO SECTION */}
      <div id="hero">
        <Hero />
      </div>

      {/* SERVICES SECTION */}
      <SectionWrap id="services">
        <Services />
      </SectionWrap>

      {/* CHALLENGES */}
      <div id="challenges">
        <Challenges />
      </div>

      {/* INDUSTRIES */}
      <div id="industries">
        <Industries />
      </div>

      {/* CASE STUDIES */}
      <SectionWrap id="case-studies">
        <CaseStudies />
      </SectionWrap>

      {/* CONTACT FORM */}
      <SectionWrap id="contact">
        <ContactForm />
      </SectionWrap>

    </Page>
  );
}
