// src/components/sections/TrustedPartners/index.tsx
"use client";

import React from "react";
import styled from "styled-components";

// --- Types ---
type PartnerItem = {
  id: string;
  title: string;
  desc: string;
  badge?: string;
  imgSrc: string;
};

// --- Data ---
const partners: PartnerItem[] = [
  {
    id: "iso9001",
    title: "ISO 9001",
    desc: "Certified to comply with the international standards of quality management.",
    badge: "ISO-certified",
    imgSrc: "/assets/partners/iso-9001.png",
  },
  {
    id: "clutch",
    title: "Clutch",
    desc: "4.9 of 5 (17 reviews)",
    badge: "★ 4.9 of 5",
    imgSrc: "/assets/partners/clutch-logo.png",
  },
  {
    id: "upwork",
    title: "Upwork",
    desc: "Job Success Upwork's Top Rated Agency.",
    badge: "★ 100% Job Success",
    imgSrc: "/assets/partners/upwork.png",
  },
  {
    id: "gbta",
    title: "GBTA",
    desc: "Member of Global Travel Business Association.",
    imgSrc: "/assets/partners/gbta.png",
  },
  {
    id: "techuk",
    title: "techUK",
    desc: "Member of the UK's technology trade association.",
    imgSrc: "/assets/partners/techuk.png",
  },
  {
    id: "itukraine",
    title: "IT Ukraine Association",
    desc: "Members of the largest IT Community in Ukraine.",
    imgSrc: "/assets/partners/it-association.png",
  },
  {
    id: "iso27001",
    title: "ISO/IEC 27001:2022",
    desc: "Certified to comply with the international standards of information security.",
    imgSrc: "/assets/partners/iso-27001.png",
  },
  {
    id: "webflow",
    title: "Webflow Experts",
    desc: "Confirmation that we provide high-quality services.",
    imgSrc: "/assets/partners/webflow.png",
  },
  {
    id: "scrum",
    title: "Professional Scrum Master™ I",
    desc: "The certificate confirms the successful use of Scrum by our project managers.",
    imgSrc: "/assets/partners/scrum.png",
  },
  {
    id: "googlecloud",
    title: "Google Cloud Certified",
    desc: "Cloud Digital Leader.",
    imgSrc: "/assets/partners/google-cloud.png",
  },
  {
    id: "aws-arch",
    title: "AWS Certified",
    desc: "AWS Solutions Architect Associate.",
    imgSrc: "/assets/partners/aws-arch.png",
  },
  {
    id: "aws-sys",
    title: "AWS Certified",
    desc: "AWS SysOps Administrator Associate.",
    imgSrc: "/assets/partners/aws-sys.png",
  },
  {
    id: "clutch-award-1",
    title: "Top Clutch Award",
    desc: "Top app developers in supply chain, logistics & transport.",
    imgSrc: "/assets/partners/clutch-badge.png",
  },
  {
    id: "clutch-award-2",
    title: "Top Clutch Award",
    desc: "Top app developers in hospitality & leisure.",
    imgSrc: "/assets/partners/clutch-badge.png",
  },
  {
    id: "clutch-award-3",
    title: "Top Clutch Award",
    desc: "Top app developers in GPS, navigation & GIS.",
    imgSrc: "/assets/partners/clutch-badge.png",
  },
];

export default function TrustedPartners() {
  return (
    <Section>
      <Container>
        <HeaderWrapper>
          <IconWrapper>
             {/* Coax Style Icon */}
             <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
               <rect x="2" y="2" width="9" height="9" fill="#0b5cff"/>
               <rect x="13" y="2" width="9" height="9" fill="#0b5cff" opacity="0.2"/>
               <rect x="2" y="13" width="9" height="9" fill="#0b5cff" opacity="0.2"/>
               <rect x="13" y="13" width="9" height="9" fill="#0b5cff"/>
             </svg>
          </IconWrapper>
          <SectionTitle>Trusted software partner</SectionTitle>
        </HeaderWrapper>

        <GridContainer>
          {partners.map((p) => (
            <Card key={p.id}>
              {p.badge && <Badge>{p.badge}</Badge>}
              
              <ContentRow>
                <LogoColumn>
                  <img 
                    src={p.imgSrc} 
                    alt={p.title} 
                    // Use a fallback if image fails to load to keep layout intact
                    onError={(e) => (e.currentTarget.style.display = 'none')} 
                  />
                </LogoColumn>
                
                <TextColumn>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDesc>{p.desc}</CardDesc>
                </TextColumn>
              </ContentRow>
            </Card>
          ))}
        </GridContainer>
      </Container>
    </Section>
  );
}

/* --- Styled Components --- */

const Section = styled.section`
  padding: 120px 0;
  background-color: #f7f7fa;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
`;

const Container = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 24px;
`;

/* --- Header --- */
const HeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 70px;
`;

const IconWrapper = styled.div`
  margin-bottom: 20px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #f4f6fc; /* Very subtle blue bg for icon container */
`;

const SectionTitle = styled.h2`
  font-size: 52px;
  font-weight: 500; /* Clean, modern weight */
  color: #121212;
  margin: 0;
  letter-spacing: -1.5px;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

/* --- Grid Layout --- */
const GridContainer = styled.div`
  display: grid;
  /* 
     This creates the 1px border lines.
     We set the background to the border color (#E6E8EC).
     We set the gap to 1px.
     We make the children (cards) white.
     Result: Clean internal borders.
  */
  background-color: #E6E8EC; 
  gap: 1px;
  border: 1px solid #E6E8EC; /* Outer border */
  
  /* 3 Columns on Large Screens */
  grid-template-columns: repeat(3, 1fr);

  /* 2 Columns on Laptops/Tablets (Matches your request for 2 boxes on 100% if screen is smaller) */
  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* 1 Column on Mobile */
  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

/* --- Card Styles --- */
const Card = styled.div`
  background-color: #ffffff;
  padding: 40px; /* Spacious padding for beauty */
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 220px; /* Ensures consistent height */
  transition: all 0.2s ease-in-out;

  /* Subtle hover effect */
  &:hover {
    background-color: #FAFAFA;
    box-shadow: inset 0 0 20px rgba(0,0,0,0.01); 
    z-index: 1; 
  }
`;

const Badge = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: #eff6ff; /* Light blue bg */
  color: #2563eb; /* Strong blue text */
  font-size: 11px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ContentRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 28px; /* Space between logo and text */
`;

const LogoColumn = styled.div`
  flex-shrink: 0;
  width: 60px; /* Fixed width for alignment */
  height: 60px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 4px; /* Optical alignment with text */

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    filter: grayscale(100%); /* Optional: makes logos look uniform/grey */
    opacity: 0.8;
    transition: filter 0.3s;
  }

  /* On hover of card, we could bring color back if desired:
  ${Card}:hover & img {
    filter: grayscale(0%);
    opacity: 1;
  } 
  */
`;

const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #121212;
  margin: 0 0 10px 0;
  line-height: 1.3;
`;

const CardDesc = styled.p`
  font-size: 14px;
  color: #64748b; /* Slate grey */
  margin: 0;
  line-height: 1.6;
  font-weight: 400;
`;