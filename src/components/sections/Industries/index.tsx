// src/components/sections/Industries/index.tsx
"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "react-feather";

type Industry = {
  name: string;
  desc: string;
  imgs: string[];
};

const industries: Industry[] = [
  {
    name: "Retail",
    desc:
      "Create inventory and order management systems and omnichannel commerce platforms across retail segments.",
    imgs: ["/images/industry-ecommerce.jpg", "industry-ecommerce.jpg"],
  },
  {
    name: "Travel",
    desc:
      "Create travel management systems and booking platforms across different segments.",
    imgs: ["/images/industry-it.jpg", "/images/industry-it.jpg"],
  },
  {
    name: "Healthcare",
    desc: "Build secure healthcare and telemedicine systems for providers and patients.",
    imgs: ["industry-health.jpg", "industry-health.jpg"],
  },
  {
    name: "Logistics",
    desc: "Develop logistics, tracking, and transportation management solutions.",
    imgs: ["/images/industry-logistics.jpg", "/images/industry-logistics.jpg"],
  },
  {
    name: "Finance",
    desc: "Build fintech platforms, investment tools, and financial automation systems.",
    imgs: ["/images/industry-finance.jpg", "/images/industry-finance.jpg"],
  },
];

/* ---------- Styled (all template literals are balanced) ---------- */

const Wrapper = styled.section`
  width: 100%;
  padding: 110px 0;
  background: #f5f5fa;
  color: #1c1c1c;
`;

const Container = styled.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 0 28px;
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 52px;
  font-weight: 800;
  margin-bottom: 8px;
`;

const SubHeading = styled.p`
  text-align: center;
  max-width: 760px;
  margin: 0 auto 60px;
  font-size: 16px;
  color: #6b6b6b;
  line-height: 1.6;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 560px 1fr;
  gap: 48px;
  align-items: center;
  position: relative;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const LeftCard = styled.div`
  background: #ffffff;
  padding: 34px;
  border-radius: 16px;
  box-shadow: 0 18px 45px rgba(18, 22, 35, 0.06);
  position: relative;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h3`
  font-size: 34px;
  font-weight: 800;
  margin: 0;
`;

const TinyControls = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const ArrowBtnSmall = styled.button`
  width: 38px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid rgba(15, 30, 70, 0.06);
  background: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const Desc = styled.p`
  color: #575757;
  font-size: 16px;
  line-height: 1.72;
  max-width: 460px;
  margin-top: 18px;
`;

const CTA = styled.button`
  margin-top: 26px;
  padding: 12px 28px;
  border-radius: 8px;
  border: none;
  background: #0b5cff;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
`;

const IndustryList = styled.ul`
  list-style: none;
  padding: 18px 0 0;
  margin: 0;
  color: #a8a8a8;
  font-size: 14px;
  line-height: 1.8;
`;

const IndustryListItem = styled.li<{ active?: boolean }>`
  opacity: ${({ active }) => (active ? 1 : 0.45)};
  font-weight: ${({ active }) => (active ? 700 : 500)};
  cursor: pointer;
`;

const RightPane = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 360px;

  @media (max-width: 1100px) {
    order: 1;
    min-height: 300px;
  }
`;

const ImageStack = styled.div`
  width: 100%;
  max-width: 720px;
  height: 420px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 1100px) {
    height: 360px;
  }
`;

/* Use styled(motion.img) so types align */
const StackImage = styled(motion.img)`
  position: absolute;
  max-width: 72%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 30px 60px rgba(17, 24, 39, 0.14);
  user-select: none;
  -webkit-user-drag: none;
  border: 6px solid rgba(255, 255, 255, 0.8);
`;

// const CenterArrows = styled.div`
//   position: absolute;
//   left: 50%;
//   transform: translateX(-50%);
//   top: 50%;
//   display: flex;
//   gap: 12px;
//   z-index: 30;

//   @media (max-width: 1100px) {
//     top: calc(100% + 12px);
//   }
// `;

const ArrowBtn = styled.button`
  width: 56px;
  height: 56px;
  border-radius: 10px;
  border: none;
  background: #ffffff;
  box-shadow: 0 12px 30px rgba(17, 24, 39, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const PageIndicator = styled.div`
  position: absolute;
  right: 18px;
  top: 18px;
  font-size: 13px;
  color: #9aa0b4;
`;

const SmallImageControls = styled.div`
  position: absolute;
  bottom: -14px;
  right: 36px;
  display: flex;
  gap: 10px;
`;

/* responsive tweaks */
const ResponsiveStyles = styled.div`
  @media (max-width: 520px) {
    h3 {
      font-size: 26px;
    }
    .image-stack {
      height: 260px;
    }
  }
`;

/* ---------- Component ---------- */

export default function Industries(): JSX.Element {
  const [index, setIndex] = useState<number>(0);
  const current = industries[index];
  const [frontIdx, setFrontIdx] = useState<number>(0);

  useEffect(() => {
    setFrontIdx(0);
  }, [index]);

  const prev = () => setIndex((i) => (i - 1 + industries.length) % industries.length);
  const next = () => setIndex((i) => (i + 1) % industries.length);

  const prevImg = () => setFrontIdx((p) => (p - 1 + current.imgs.length) % current.imgs.length);
  const nextImg = () => setFrontIdx((p) => (p + 1) % current.imgs.length);

  return (
    <Wrapper>
      <Container>
        <Heading>Industries we serve</Heading>
        <SubHeading>
          COAX Software applies industry-specific knowledge to each product design and development project,
          using this background to streamline the product development life cycle.
        </SubHeading>

        <Layout>
          <LeftCard>
            <TitleRow>
              <Title>{current.name}</Title>
              <TinyControls>
                <ArrowBtnSmall aria-label="previous industry" onClick={prev}>
                  <ChevronLeft size={16} />
                </ArrowBtnSmall>
                <ArrowBtnSmall aria-label="next industry" onClick={next}>
                  <ChevronRight size={16} />
                </ArrowBtnSmall>
              </TinyControls>
            </TitleRow>

            <Desc>{current.desc}</Desc>
            <CTA>Learn more</CTA>

            <IndustryList>
              {industries.map((it, i) => (
                <IndustryListItem key={it.name} active={i === index} onClick={() => setIndex(i)}>
                  {it.name}
                </IndustryListItem>
              ))}
            </IndustryList>

            <PageIndicator>
              {index + 1}/{industries.length}
            </PageIndicator>
          </LeftCard>

          <RightPane>
            <ImageStack className="image-stack" aria-hidden={false}>
              <AnimatePresence mode="wait">
                {current.imgs.map((src, i) => {
                  // pos: 0 = front; 1 = behind; 2 = further behind
                  const pos = ((i - frontIdx) + current.imgs.length) % current.imgs.length;

                  const variants = {
                    enter: (p: number) => ({ opacity: 0, x: 40 * p, scale: 0.96 + p * 0.02 }),
                    center: (p: number) => ({
                      opacity: 1,
                      x: 12 * p,
                      scale: 1 - p * 0.03,
                      zIndex: 20 - p,
                    }),
                    exit: { opacity: 0, x: -60, scale: 0.94 },
                  };

                  const styleOverrides: React.CSSProperties = {
                    transform: `translateX(${12 * pos}px) rotate(${pos === 0 ? "0deg" : pos === 1 ? "-2deg" : "-4deg"})`,
                    zIndex: 100 - pos,
                    width: pos === 0 ? "72%" : pos === 1 ? "60%" : "50%",
                    top: pos === 0 ? "0px" : `${6 + pos * 6}px`,
                  };

                  return (
                    <StackImage
                      key={src}
                      src={src}
                      alt={`${current.name}-${i}`}
                      draggable={false}
                      custom={pos}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      variants={variants}
                      transition={{ duration: 0.45 }}
                      style={styleOverrides}
                    />
                  );
                })}
              </AnimatePresence>
            </ImageStack>

            {/* <CenterArrows>
              <ArrowBtn aria-label="previous industry large" onClick={prev}>
                <ChevronLeft size={20} />
              </ArrowBtn>
              <ArrowBtn aria-label="next industry large" onClick={next}>
                <ChevronRight size={20} />
              </ArrowBtn>
            </CenterArrows> */}

            <SmallImageControls>
              <button
                onClick={prevImg}
                style={{
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.06)",
                  padding: "8px 10px",
                  background: "#fff",
                }}
              >
                Prev
              </button>
              <button
                onClick={nextImg}
                style={{
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.06)",
                  padding: "8px 10px",
                  background: "#fff",
                }}
              >
                Next
              </button>
            </SmallImageControls>
          </RightPane>
        </Layout>
      </Container>
      <ResponsiveStyles />
    </Wrapper>
  );
}
