// src/components/sections/Hero.tsx
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { COLORS } from "../../styles/global";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const HeroWrap = styled.section`
  min-height: 80vh;
  display: flex;
  align-items: center;
  position: relative;
  padding: 105px 20px;
  overflow: hidden;

  background: linear-gradient(135deg, #2b945f 0%, #1d6d45 100%);
`;

const Inner = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  gap: 60px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const Left = styled.div`
  flex: 1;
`;

const Title = styled(motion.h1)`
  font-size: clamp(40px, 6vw, 84px);
  line-height: 1.05;
  margin: 0;
  font-weight: 900;
  color: ${COLORS.white};
`;

const Subtitle = styled(motion.p)`
  color: rgba(255, 255, 255, 0.92);
  max-width: 540px;
  margin-top: 22px;
  font-size: 20px;
  line-height: 1.6;
`;

const CTA = styled(motion.a)`
  display: inline-block;
  margin-top: 32px;
  background: ${COLORS.lightGreen};
  color: ${COLORS.white};
  padding: 15px 22px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 17px;
  cursor: pointer;
  transition: 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    background: white;
    color: #207549;
    border-color: white;
    transform: scale(1.06);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  }
`;

const Right = styled.div`
  width: 560px;        /* ⬅️ INCREASED FROM 430px */
  max-width: 48%;
  position: relative;
`;

export default function Hero() {
  return (
    <HeroWrap>
      <Inner>
        <Left>
          <Title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Simplifying your toughest tech challenges
          </Title>

          <Subtitle
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to Code Nest, your growth partner in web development,
            app solutions and digital transformation.
          </Subtitle>

          <CTA
            href="#contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
          >
            Get a Free Quote
          </CTA>
        </Left>

        <Right>
          {/* ⬅️ BIGGER LOTTIE WRAPPER */}
          <div
            style={{
              width: "560px",   // ⬅️ Updated size
              height: "560px",  // ⬅️ Updated size
            }}
          >
            <DotLottieReact
              src="https://lottie.host/a348fa15-4dce-447b-a974-b58294cb4864/1eQUnUkI3U.lottie"
              loop
              autoplay
            />
          </div>
        </Right>
      </Inner>
    </HeroWrap>
  );
}
