"use client";

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, ArrowRight } from "react-feather";

// --- Types ---
type FeedbackItem = {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  imgSrc: string;
  logoSrc?: string;
  hasVideo?: boolean;
  ctaText?: string;
};

// --- Data ---
const feedbacks: FeedbackItem[] = [
  {
    id: 1,
    name: "Bohdan Zabawskyj",
    role: "Co-founder and CPO at Fortay.ai",
    company: "Fortay.ai",
    quote: "In my direct experience, I have found the engineering resources to be consistently professional and proficient. I will recommend COAX to any organization that's looking to execute on the evolution and growth of their platform.",
    imgSrc: "/assets/feedback/bohdan.jpg",
    hasVideo: true,
  },
  {
    id: 2,
    name: "Dan Brooks",
    role: "President, Krytter",
    company: "Krytter",
    quote: "I was most impressed by the quality of the end product. While my ideas formed the basis for the work, they delivered a far more superior product than I imagined with greater flexibility and viability of features.",
    imgSrc: "/assets/feedback/dan.jpg",
    logoSrc: "/assets/feedback/krytter-logo.png",
    ctaText: "See the project",
  },
  {
    id: 3,
    name: "Michael Smith",
    role: "CTO at TechFlow",
    company: "TechFlow",
    quote: "Their team integrated seamlessly with ours. The communication was transparent, and the delivery was always on time. A truly reliable partner.",
    imgSrc: "/assets/feedback/michael.jpg",
    ctaText: "Read case study",
  },
];

// --- Animation Config ---
const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

// Optimized variants for GPU performance
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%", 
    opacity: 0,
    zIndex: 0,
    scale: 1, // Keep scale 1 to reduce calculation
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 1,
  }),
};

export default function ClientFeedback() {
  const [[page, direction], setPage] = useState([0, 0]);

  // Infinite looping logic
  const feedbackIndex = Math.abs(page % feedbacks.length);
  const current = feedbacks[feedbackIndex];

  // --- Aggressive Image Preloading ---
  useEffect(() => {
    // Preload all images immediately to prevent lag on swipe
    feedbacks.forEach((item) => {
      const img = new Image();
      img.src = item.imgSrc;
      if (item.logoSrc) {
        const logo = new Image();
        logo.src = item.logoSrc;
      }
    });
  }, []);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <Section>
      <Container>
        <HeaderTitle>Client feedback</HeaderTitle>

        <SliderWrapper>
          <DecorLine viewBox="0 0 400 200" fill="none">
            <path
              d="M10,180 C80,180 100,100 200,100 S 320,180 390,180"
              stroke="#0b5cff"
              strokeWidth="3"
              fill="none"
            />
          </DecorLine>

          <StackLayerOne />
          <StackLayerTwo />

          <CardWindow>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <MotionCard
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                // Smoother easing function instead of spring (lighter on CPU)
                transition={{
                  x: { type: "tween", ease: "easeInOut", duration: 0.4 },
                  opacity: { duration: 0.2 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
              >
                <ImageSide>
                  {current.logoSrc && (
                    <LogoOverlay src={current.logoSrc} alt="logo" />
                  )}
                  <ProfileImg 
                    src={current.imgSrc} 
                    alt={current.name} 
                    loading="eager" // Force immediate load
                    decoding="async"
                  />
                  {current.hasVideo && (
                    <VideoBtn>
                      Watch video <Play size={12} fill="currentColor" style={{ marginLeft: 6 }} />
                    </VideoBtn>
                  )}
                </ImageSide>

                <ContentSide>
                  <QuoteIcon>“</QuoteIcon>
                  <QuoteText>{current.quote}</QuoteText>
                  <AuthorBlock>
                    <AuthorName>{current.name}</AuthorName>
                    <AuthorRole>{current.role}</AuthorRole>
                  </AuthorBlock>
                  {current.ctaText && (
                    <CtaButton>
                      {current.ctaText}
                      <ArrowRight size={14} style={{ marginLeft: 6 }} />
                    </CtaButton>
                  )}
                </ContentSide>
              </MotionCard>
            </AnimatePresence>
          </CardWindow>

          <Controls>
            <NavBtn onClick={() => paginate(-1)}>
              <ChevronLeft size={20} />
            </NavBtn>
            <NavBtn onClick={() => paginate(1)}>
              <ChevronRight size={20} />
            </NavBtn>
          </Controls>
        </SliderWrapper>
      </Container>
    </Section>
  );
}

/* --- Styled Components --- */

const Section = styled.section`
  padding: 100px 0 140px;
  background-color: #ffffff;
  overflow: hidden; 
  font-family: 'Inter', sans-serif;
`;

const Container = styled.div`
  max-width: 1080px; 
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
`;

const HeaderTitle = styled.h2`
  text-align: center;
  font-size: 56px;
  font-weight: 500;
  color: #09323b;
  margin-bottom: 60px;
  letter-spacing: -1.5px;
  
  /* Hardware acceleration for text */
  transform: translateZ(0);

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const SliderWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  height: 480px; 
  /* Reduce paint costs */
  transform: translate3d(0, 0, 0);

  @media (max-width: 850px) {
    height: auto;
    min-height: 750px;
  }
`;

const DecorLine = styled.svg`
  position: absolute;
  bottom: -80px;
  right: -150px;
  width: 500px;
  height: 300px;
  z-index: 0;
  opacity: 1;
  pointer-events: none;
  path {
    stroke: #0a313b;
    stroke-width: 3px;
  }
`;

const StackLayerOne = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  right: -10px;
  bottom: -10px;
  height: 100%;
  background: rgba(164, 224, 64, 0.3);
  border-radius: 4px;
  z-index: 1;
  /* Simpler clip path */
  clip-path: polygon(0 0, 100% 0, 100% 85%, 93% 100%, 0 100%);
`;

const StackLayerTwo = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
  right: -20px;
  bottom: -20px;
  height: 100%;
  background: #28a665;
  border-radius: 4px;
  z-index: 0;
  clip-path: polygon(0 0, 100% 0, 100% 85%, 93% 100%, 0 100%);
`;

const CardWindow = styled.div`
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  overflow: visible; 
  /* Create new stacking context */
  isolation: isolate; 
`;

const MotionCard = styled(motion.div)`
  background-color: #ffff; 
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 42% 58%; 
  position: absolute;
  top: 0;
  left: 0;
  cursor: grab;
  overflow: hidden; 
  clip-path: polygon(0 0, 100% 0, 100% 85%, 92% 100%, 0 100%);
  border-radius: 4px;
  
  /* --- PERFORMANCE FIXES --- */
  will-change: transform, opacity; /* Tell browser this moves */
  transform: translate3d(0, 0, 0); /* Force GPU */
  backface-visibility: hidden; /* Prevent flickering */
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);

  &:active {
    cursor: grabbing;
  }

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    grid-template-rows: 350px auto;
    clip-path: none;
    border-radius: 12px;
    height: auto;
    min-height: 100%;
  }
`;

const ImageSide = styled.div`
  position: relative;
  background-color: #f0f0f0;
  height: 100%; 
  width: 100%;
  /* Fix image flicker */
  transform: translateZ(0);
`;

const ProfileImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover; 
  object-position: top center;
  display: block;
`;

const LogoOverlay = styled.img`
  position: absolute;
  top: 24px;
  right: 24px;
  width: 100px;
  height: auto;
  object-fit: contain;
  z-index: 2;
  background: #fff;
  padding: 8px;
  border-radius: 4px;
`;

const VideoBtn = styled.button`
  position: absolute;
  bottom: 24px;
  left: 24px;
  background: #ffffff;
  color: #0b5cff;
  border: none;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  border-radius: 4px;
  cursor: pointer;
  z-index: 2;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

const ContentSide = styled.div`
  padding: 60px 50px 80px; 
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  @media (max-width: 850px) {
    padding: 40px 24px;
  }
`;

const QuoteIcon = styled.div`
  font-size: 60px;
  line-height: 1;
  color: #28a665; 
  font-family: serif;
  margin-bottom: 16px;
`;

const QuoteText = styled.p`
  font-size: 20px;
  line-height: 1.5;
  color: #121212;
  font-weight: 400;
  margin-bottom: 32px;
`;

const AuthorBlock = styled.div`
  margin-top: auto; 
`;

const AuthorName = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #121212;
  margin-bottom: 4px;
`;

const AuthorRole = styled.div`
  font-size: 14px;
  color: #444;
`;

const CtaButton = styled.button`
  margin-top: 24px;
  background: #0b363d;
  color: #fff;
  border: none;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  transition: background 0.2s;

  &:hover {
    background: #28a665;
  }
`;

const Controls = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 40px; 
  position: absolute;
  bottom: -70px;
  left: 0;
  right: 0;
  z-index: 20;
`;

const NavBtn = styled.button`
  width: 48px;
  height: 48px;
  border: 1px solid #e1e1e1;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #888;
  transition: all 0.2s;
  margin-bottom: -20px;

  &:hover {
    border-color: #28a665;
    color: #28a665;
  }
`;