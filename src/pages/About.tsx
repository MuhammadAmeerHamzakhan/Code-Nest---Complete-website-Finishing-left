"use client";

import React from "react";
import styled from "styled-components";
import { COLORS } from "../styles/global";
import Counter from "../components/Counter"; // ✅ Added this import

// ========= Styled Components ========== //

const PageWrap = styled.div`
  background: #f5f6ff;
  color: #0c1215;
  padding-top: 80px;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: auto;
  padding: 0 24px;
`;

/* ========== HERO SECTION ========== */
const HeroWrap = styled.section`
  text-align: center;
  padding: 120px 0 80px;
`;

const HeroTitle = styled.h1`
  font-size: 85px;
  font-weight: 700;
  line-height: 1.05;
  color: #0c1215;

  @media (max-width: 768px) {
    font-size: 50px;
  }

  strong {
    color: ${COLORS.lightGreen};
  }
`;

const HeroVideoCircle = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 40px;
  border: 4px solid ${COLORS.lightGreen};
  display: flex;
  align-items: center;
  justify-content: center;

  video,
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const SubText = styled.p`
  max-width: 700px;
  margin: 20px auto 0;
  font-size: 19px;
  color: #555;
`;

/* ========== MISSION SECTION ========== */

const MissionWrap = styled.section`
  margin: 120px 0;
  padding-bottom: 40px;
`;

const MissionHeading = styled.h2`
  text-align: center;
  font-size: 52px;
  font-weight: 700;
  color: #0c1215;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const MissionRow = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr 1fr;
  gap: 20px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`;

const MissionLeft = styled.div`
  padding-right: 20px;
  font-size: 28px;
  font-weight: 500;
  line-height: 1.3;
  color: #151515;
`;

const StatCard = styled.div`
  padding: 30px;
  border-left: 1px solid #ddd;

  h3 {
    font-size: 42px;
    font-weight: 700;
    color: ${COLORS.lightGreen};
  }

  p {
    font-size: 15px;
    margin-bottom: 8px;
    color: #555;
  }
`;

// ====================================== //

export default function AboutPage() {
  return (
    <PageWrap>
      <Container>
        {/* ========== HERO ========== */}
        <HeroWrap>
          <HeroVideoCircle>
            <img src="/assets/team.jpg" alt="Team" />
          </HeroVideoCircle>

          <HeroTitle>
            We are <strong>Code Nest</strong>
          </HeroTitle>

          <SubText>
            Code Nest delivers scalable, modern software solutions — connecting
            strategy, engineering, growth and digital experiences that help
            businesses scale globally.
          </SubText>
        </HeroWrap>

        {/* ========== MISSION ========== */}
        <MissionWrap>
          <MissionHeading>We empower teams to create value</MissionHeading>

          <MissionRow>
            <MissionLeft>
              The Code Nest mission is to help our customers and teammates grow.
            </MissionLeft>

            <StatCard>
              <p>Team</p>
              <h3>
                <Counter end={25} suffix="+" />   {/* ✅ ANIMATED */}
              </h3>
            </StatCard>

            <StatCard>
              <p>Projects Delivered</p>
              <h3>
                <Counter end={100} suffix="+" />   {/* ✅ ANIMATED */}
              </h3>
            </StatCard>

            <StatCard>
              <p>Development Centers</p>
              <h3>
                <Counter end={2} />               {/* ✅ ANIMATED */}
              </h3>
            </StatCard>
          </MissionRow>
        </MissionWrap>
      </Container>
    </PageWrap>
  );
}
