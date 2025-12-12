// src/components/sections/Industries/index.tsx
"use client";

import React, { useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "react-feather";

// --- Data Configuration ---
// Replace image paths with your actual assets
const industries = [
  {
    id: "travel",
    name: "Travel",
    desc: "Create travel management systems and booking platforms across different segments.",
    color: "#a3e040", // The lime green from the screenshot
    brandName: "HOSTY",
    images: ["/images/travel-device-1.png", "/images/travel-device-2.png"],
  },
  {
    id: "retail",
    name: "Retail",
    desc: "Create inventory and order management systems and omnichannel commerce platforms across retail segments.",
    color: "#ffbb00",
    brandName: "SHOPPY",
    images: ["/images/retail-device.png"],
  },
  {
    id: "legal",
    name: "Legal",
    desc: "Digitalize legal workflows and document management for law firms and corporate departments.",
    color: "#9b51e0",
    brandName: "LEX",
    images: ["/images/legal-device.png"],
  },
  {
    id: "logistics",
    name: "Logistics",
    desc: "Develop logistics, tracking, and transportation management solutions.",
    color: "#2f80ed",
    brandName: "TRACK",
    images: ["/images/logistics-device.png"],
  },
  {
    id: "finance",
    name: "Finance",
    desc: "Build fintech platforms, investment tools, and financial automation systems.",
    color: "#eb5757",
    brandName: "COIN",
    images: ["/images/finance-device.png"],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    desc: "Build secure healthcare and telemedicine systems for providers and patients.",
    color: "#00c2cb",
    brandName: "MEDIC",
    images: ["/images/health-device.png"],
  },
  {
    id: "construction",
    name: "Construction",
    desc: "Software solutions for project management, blueprints, and resource tracking.",
    color: "#f2994a",
    brandName: "BUILD",
    images: ["/images/construction-device.png"],
  },
];

export default function Industries() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = industries[currentIndex];

  const next = () => setCurrentIndex((prev) => (prev + 1) % industries.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + industries.length) % industries.length);

  return (
    <SectionWrapper>
      <MainContainer>
        {/* Global Heading */}
        <SectionHeader>
          <MainHeading>Industries we serve</MainHeading>
          <SubHeading>
            COAX Software applies industry-specific knowledge to each product
            design and development project, using this background to streamline
            the product development life cycle.
          </SubHeading>
        </SectionHeader>

        {/* Content Card Area */}
        <ContentLayout>
          {/* --- LEFT CARD --- */}
          <LeftPanel>
            <TopContent>
              <CardHeader>
                <TitleWrapper>
                  {/* Colored Icon Box */}
                  <IconBox style={{ backgroundColor: current.color }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2L2 7L12 12L22 7L12 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 17L12 22L22 17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 12L12 17L22 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </IconBox>
                  <IndustryTitle>{current.name}</IndustryTitle>
                </TitleWrapper>

                {/* Navigation Arrows */}
                <NavControls>
                  <NavButton onClick={prev} aria-label="Previous">
                    <ChevronLeft size={18} />
                  </NavButton>
                  <NavButton onClick={next} aria-label="Next">
                    <ChevronRight size={18} />
                  </NavButton>
                </NavControls>
              </CardHeader>

              {/* Text Description */}
              <AnimatePresence mode="wait">
                <TextContent
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Description>{current.desc}</Description>
                  <LearnMoreButton>
                    Learn more
                    <ArrowIconWrapper>
                       <ArrowRight size={14} />
                    </ArrowIconWrapper>
                  </LearnMoreButton>
                </TextContent>
              </AnimatePresence>
            </TopContent>

            {/* List Menu at Bottom */}
            <BottomContent>
              <ListLabel>/ Industries</ListLabel>
              <MenuUl>
                {industries.map((item, idx) => (
                  <MenuLi
                    key={item.id}
                    $active={idx === currentIndex}
                    onClick={() => setCurrentIndex(idx)}
                  >
                    {item.name}
                  </MenuLi>
                ))}
              </MenuUl>
            </BottomContent>
          </LeftPanel>

          {/* --- RIGHT PANEL (IMAGE) --- */}
          <RightPanel>
            <AnimatePresence mode="wait">
              <ShowcaseContainer
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {/* Brand Name Watermark (Top Right) */}
                <BrandWatermark>{current.brandName}</BrandWatermark>

                {/* Images */}
                <ImageWrapper>
                  {/* We map images. In the screenshot, there are two overlapping phones.
                      If you only have one image, it will center. 
                      If two, CSS will slightly stagger them. */}
                  {current.images.map((src, i) => (
                    <StyledImg
                      key={i}
                      src={src}
                      alt={`${current.name} mockup`}
                      $index={i}
                      $total={current.images.length}
                    />
                  ))}
                </ImageWrapper>
              </ShowcaseContainer>
            </AnimatePresence>
          </RightPanel>
        </ContentLayout>
      </MainContainer>
    </SectionWrapper>
  );
}

// --- Styled Components ---

const SectionWrapper = styled.section`
  width: 100%;
  padding: 100px 0;
  background-color: #f7f7fa; /* Very light background for page */
  font-family: 'Inter', sans-serif; /* Ensure you have this font imported in your layout */
  color: #1c1c1c;
`;

const MainContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 40px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

// --- Headers ---

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 70px;
`;

const MainHeading = styled.h2`
  font-size: 56px;
  font-weight: 700;
  color: #121212;
  margin-bottom: 24px;
  letter-spacing: -1.5px;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const SubHeading = styled.p`
  max-width: 800px;
  margin: 0 auto;
  font-size: 16px;
  line-height: 1.6;
  color: #6b6b6b;
`;

// --- Layout Grid ---

const ContentLayout = styled.div`
  display: grid;
  /* Exact layout ratio from screenshot (roughly 40% left, 60% right) */
  grid-template-columns: 480px 1fr; 
  gap: 24px; /* Small gap between the two white boxes */
  align-items: stretch;
  min-height: 600px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    min-height: auto;
  }
`;

// --- Left Panel Styles ---

const LeftPanel = styled.div`
  background: #ffffff;
  /* Soft shadow */
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.03); 
  border-radius: 4px; /* Slight rounded corners, not pill shaped */
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* Pushes list to bottom */
  position: relative;
  height: 100%;
`;

const TopContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
`;

const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const IconBox = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 4px; /* Small rounding */
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  
  /* If you want purely color without icon, remove SVG inside in render */
  svg {
    opacity: 0.8; 
    width: 14px;
    height: 14px;
  }
`;

const IndustryTitle = styled.h3`
  font-size: 36px;
  font-weight: 700; /* Bold title */
  color: #121212;
  margin: 0;
  letter-spacing: -1px;
`;

const NavControls = styled.div`
  display: flex;
  gap: 10px;
`;

const NavButton = styled.button`
  width: 42px;
  height: 42px;
  border: 1px solid #e1e3e6;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #8a8a8a;
  border-radius: 4px; /* Slight round */
  transition: all 0.2s;

  &:hover {
    border-color: #248253;
    color: #248253;
  }
`;

const TextContent = styled(motion.div)`
  /* Container for desc + button */
`;

const Description = styled.p`
  font-size: 16px;
  line-height: 1.7;
  color: #6b6b6b;
  margin-bottom: 32px;
  max-width: 95%;
`;

const LearnMoreButton = styled.button`
  background-color: #248253; 
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  padding: 14px 24px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background-color: #0b373d;
  }
`;

const ArrowIconWrapper = styled.span`
  display: flex;
  align-items: center;
  margin-left: 20px; /* Space between text and arrow */
`;

const BottomContent = styled.div`
  margin-top: 60px; /* Ensure space between content and list */
`;

const ListLabel = styled.div`
  font-size: 14px;
  color: #999999;
  margin-bottom: 24px;
  text-transform: capitalize;
`;

const MenuUl = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const MenuLi = styled.li<{ $active?: boolean }>`
  font-size: 16px;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "#0b373d" : "#d1d1d1")}; /* Blue active, Grey inactive */
  font-weight: ${({ $active }) => ($active ? "700" : "500")};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ $active }) => ($active ? "#0b373d" : "#888")};
  }
`;

// --- Right Panel Styles ---

const RightPanel = styled.div`
  background: #f4f5f9; /* Light grey specific to Coax design */
  border-radius: 4px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ShowcaseContainer = styled(motion.div)`
  width: 100%;
  height: 100%;
  position: relative;
`;

const BrandWatermark = styled.div`
  position: absolute;
  top: 32px;
  right: 32px;
  font-size: 24px;
  font-weight: 700;
  color: #121212;
  letter-spacing: 2px;
  text-transform: uppercase;
  z-index: 10;
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const StyledImg = styled.img<{ $index: number; $total: number }>`
  /* Logic to handle overlapping images like in the screenshot */
  max-width: 80%;
  max-height: 80%;
  position: absolute;
  object-fit: contain;
  transition: transform 0.5s ease;
  
  /* Shadow for the devices */
  filter: drop-shadow(0px 20px 40px rgba(0,0,0,0.15));

  /* If 2 images, stagger them. 
     Index 0 (back) -> slightly left and down
     Index 1 (front) -> slightly right and up 
  */
  ${({ $index, $total }) =>
    $total > 1 && $index === 0
      ? `
      z-index: 1;
      transform: translate(-10%, 5%) scale(0.9);
      opacity: 0.9;
    `
      : $total > 1 && $index === 1
      ? `
      z-index: 2;
      transform: translate(10%, -5%);
    `
      : `
      z-index: 1;
      transform: translate(0, 0);
    `}
`;