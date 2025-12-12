import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

// --- Colors & Variables ---
const COLORS = {
  black: "#000000",
  textDark: "#111111",
  textBlue: "#0045cc", // Coax Blue
  textGrey: "#888888",
  badgeBg: "#eef2fa",
  badgeText: "#5e6ad2",
  limeAccent: "#ccff00",
  border: "#eaeaea",
  white: "#ffffff",
};

// --- Icons ---
const ArrowDiagonal = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- Data: Code Nest Projects ---
const projects = [
  {
    id: 1,
    category: "Automotive",
    title: "Exclusive Car Finance – Custom Next.js Website & Advanced Finance Calculator",
    tags: "Mobile app development / MVP development / Third-party integration / Quality assurance",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    logoText: "Exclusive",
    logoSub: "Cars",
  },
  {
    id: 2,
    category: "SaaS",
    title: "Intuit Interactive Album Platform – Feature Enhancements & System Upgrade",
    tags: "Product discovery / Web development / Cloud architecture / AI Integration",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    logoText: "Intuit",
    logoSub: "Album",
  },
  {
    id: 3,
    category: "Healthcare",
    title: "Texas Young Autism Project – Full WordPress Redesign & Custom UX",
    tags: "UX/UI Design / WordPress / Accessibility / Custom Theme",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    logoText: "TYAP",
    logoSub: "Autism Project",
  },
  {
    id: 4,
    category: "Finance",
    title: "The Choice Alliance Group – Full Website Rebuild & Security Hardening",
    tags: "FinTech / Security / WordPress / Performance Optimization",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    logoText: "Choice",
    logoSub: "Alliance",
  },
];

export default function Portfolio() {
  const [filterIndustry, setFilterIndustry] = useState("All");
  const [filterService, setFilterService] = useState("All");

  return (
    <PageWrapper>
      <Container>
        
        {/* --- HEADER --- */}
        <HeaderSection>
          <MainTitle>Portfolio</MainTitle>
          <FiltersRow>
            <FilterGroup>
              <label>Industry:</label>
              <SelectWrapper>
                <select onChange={(e) => setFilterIndustry(e.target.value)}>
                  <option value="All">All</option>
                  <option value="Automotive">Automotive</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                </select>
              </SelectWrapper>
            </FilterGroup>

            <FilterGroup>
              <label>Service:</label>
              <SelectWrapper>
                <select onChange={(e) => setFilterService(e.target.value)}>
                  <option value="All">All</option>
                  <option value="Web">Web Development</option>
                  <option value="Mobile">Mobile App</option>
                  <option value="Design">Design</option>
                </select>
              </SelectWrapper>
            </FilterGroup>
          </FiltersRow>
        </HeaderSection>

        {/* --- PROJECTS --- */}
        <ProjectsWrapper>
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* TOP ROW: Badge | Title | Button */}
              <CardHeader>
                <BadgeColumn>
                  <Badge>{project.category}</Badge>
                </BadgeColumn>

                <TitleColumn>
                  <ProjectTitle href="#">
                    {project.title}
                  </ProjectTitle>
                  <Tags>{project.tags}</Tags>
                </TitleColumn>

                <ButtonColumn>
                  <ArrowButton href="#">
                    <ArrowDiagonal />
                  </ArrowButton>
                </ButtonColumn>
              </CardHeader>

              {/* BOTTOM ROW: Visual Split (The Cut) */}
              <CardVisuals>
                {/* Left Screenshot */}
                <ScreenshotBox>
                  <img src={project.image} alt={project.title} />
                </ScreenshotBox>

                {/* Right Logo Box (Lime Green) */}
                <LogoBox>
                  <LogoContent>
                    <h3>{project.logoText}</h3>
                    {project.logoSub && <span>{project.logoSub}</span>}
                  </LogoContent>
                  <BgDecoration />
                </LogoBox>
              </CardVisuals>

            </ProjectCard>
          ))}
        </ProjectsWrapper>

      </Container>
    </PageWrapper>
  );
}

// --- STYLED COMPONENTS ---

const PageWrapper = styled.div`
  background-color: #ffffff;
  min-height: 100vh;
  padding: 120px 20px 100px;
  font-family: 'Inter', sans-serif;
`;

const Container = styled.div`
  max-width: 1240px; /* Slightly wider to match screenshot spacing */
  margin: 0 auto;
`;

// --- HEADER ---
const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 100px;
`;

const MainTitle = styled.h1`
  font-size: 80px;
  font-weight: 400; /* Thin look from screenshot */
  letter-spacing: -3px;
  color: ${COLORS.textDark};
  margin: 0 0 50px 0;

  @media (max-width: 768px) {
    font-size: 48px;
    letter-spacing: -1.5px;
  }
`;

const FiltersRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 40px;
  
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  label {
    font-size: 14px;
    color: #bbb;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  
  select {
    appearance: none;
    background-color: transparent;
    border: 1px solid ${COLORS.border};
    padding: 10px 40px 10px 20px;
    font-size: 14px;
    color: ${COLORS.textDark};
    border-radius: 2px;
    cursor: pointer;
    min-width: 160px;
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
    background-repeat: no-repeat;
    background-position: right 15px center;
    background-size: 10px;
    
    &:focus { outline: none; border-color: ${COLORS.textDark}; }
  }
`;

// --- PROJECT CARDS ---
const ProjectsWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProjectCard = styled(motion.div)`
  border-top: 1px solid ${COLORS.border};
  padding: 60px 0 80px;
  
  &:last-child {
    border-bottom: 1px solid ${COLORS.border};
  }
`;

// -- Header Grid (Badge | Title | Arrow) --
const CardHeader = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr 60px; /* Precise column widths */
  gap: 30px;
  margin-bottom: 40px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const BadgeColumn = styled.div`
  display: flex;
  align-items: flex-start;
`;

const Badge = styled.span`
  background-color: ${COLORS.badgeBg};
  color: ${COLORS.badgeText};
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  
  &::before {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    background-color: ${COLORS.badgeText};
    border-radius: 50%;
    margin-right: 8px;
  }
`;

const TitleColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProjectTitle = styled.a`
  font-size: 40px;
  font-weight: 400; /* Regular weight */
  color: ${COLORS.textBlue};
  text-decoration: none;
  line-height: 1.1;
  margin-bottom: 20px;
  transition: color 0.2s ease;
  display: block;
  /* Start dark, turn blue on hover */
  color: ${COLORS.textDark}; 

  &:hover {
    color: ${COLORS.textBlue};
  }

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const Tags = styled.p`
  font-size: 14px;
  color: #999;
  margin: 0;
  font-weight: 400;
`;

const ButtonColumn = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
`;

const ArrowButton = styled.a`
  width: 50px;
  height: 50px;
  border: 1px solid ${COLORS.border};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${COLORS.textDark};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${COLORS.textBlue};
    color: ${COLORS.textBlue};
    background-color: #fff;
  }
`;

// -- Visual Grid (The Cut) --
const CardVisuals = styled.div`
  display: grid;
  /* 2fr for image, 1fr for logo, with specific GAP for the cut */
  grid-template-columns: 2fr 1fr;
  gap: 20px; /* THE CUT IS HERE */
  height: 480px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    height: auto;
    gap: 20px;
  }
`;

const ScreenshotBox = styled.div`
  background-color: #111; /* Dark background for mockup */
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.03); /* Subtle zoom */
  }

  @media (max-width: 900px) {
    height: 300px;
  }
`;

const LogoBox = styled.div`
  background-color: ${COLORS.limeAccent};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  /* THE DOG-EAR FOLD (Top Right or Bottom Right?) 
     Screenshot shows Bottom Right Cut. */
  clip-path: polygon(
    0 0, 
    100% 0, 
    100% calc(100% - 60px), 
    calc(100% - 60px) 100%, 
    0 100%
  );

  /* Optional shadow for depth if needed, but clip-path usually clips shadow */
  
  @media (max-width: 900px) {
    height: 250px;
    clip-path: none; /* Remove cut on mobile if it looks weird stacked */
  }
`;

const LogoContent = styled.div`
  text-align: center;
  z-index: 2;
  
  h3 {
    font-size: 32px;
    font-weight: 800;
    text-transform: uppercase;
    color: ${COLORS.black};
    margin: 0;
    letter-spacing: -1px;
  }

  span {
    display: block;
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    margin-top: 5px;
    letter-spacing: 2px;
  }
`;

const BgDecoration = styled.div`
  position: absolute;
  top: -50px;
  right: -50px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%);
  border-radius: 50%;
  z-index: 1;
`;