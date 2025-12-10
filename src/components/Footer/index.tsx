// src/components/Footer/index.tsx
import React from "react";
import styled from "styled-components";
import { COLORS } from "../../styles/global";
import { FaFacebookF, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

/* safe cast to avoid TS2786 */
const FacebookIcon = FaFacebookF as unknown as React.ComponentType<any>;
const TwitterIcon = FaTwitter as unknown as React.ComponentType<any>;
const InstagramIcon = FaInstagram as unknown as React.ComponentType<any>;
const LinkedinIcon = FaLinkedin as unknown as React.ComponentType<any>;

const FooterWrap = styled.footer`
  background: #0c1215;
  color: ${COLORS.white};
  padding: 80px 0 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -120px;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 300px;
    background: radial-gradient(circle, rgba(47, 255, 173, 0.13), transparent 60%);
    filter: blur(70px);
    pointer-events: none;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: auto;
  padding: 0 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr 1fr;
  gap: 40px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Column = styled.div`
  h4 {
    font-size: 20px;
    margin-bottom: 18px;
    color: ${COLORS.white};
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 1px;
  }

  p,
  a,
  li {
    color: #cbd5e1;
    font-size: 15px;
  }

  a {
    cursor: pointer;
    position: relative;
    transition: 0.3s;

    &:hover {
      color: ${COLORS.lightGreen};
      transform: translateX(4px);
    }
  }
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 10px;
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
`;

const SocialIcon = styled.a`
  background: rgba(255, 255, 255, 0.08);
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  font-size: 16px;
  color: ${COLORS.white};
  transition: 0.25s ease-out;

  &:hover {
    background: ${COLORS.lightGreen};
    transform: translateY(-4px) scale(1.08);

    /* FIX: Icon stays white & visible */
    color: #fff;

    /* Premium glow */
    filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.6));
  }
`;

const NewsletterWrap = styled.div`
  margin-top: 18px;
  display: flex;
  gap: 8px;

  input {
    flex: 1;
    padding: 12px 14px;
    border-radius: 8px;
    border: none;
    background: rgba(255, 255, 255, 0.08);
    color: white;
    outline: none;
    font-size: 14px;
    transition: 0.2s;

    &:focus {
      background: rgba(255, 255, 255, 0.12);
    }
  }

  button {
    padding: 12px 18px;
    background: ${COLORS.lightGreen};
    border: none;
    border-radius: 8px;
    color: white;
    font-weight: 700;
    cursor: pointer;
    transition: 0.25s;

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
      background: #23b870;
    }
  }
`;

const BottomBar = styled.div`
  margin-top: 60px;
  padding: 18px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  color: #bfc6d0;
  font-size: 14px;
`;

export default function Footer() {
  return (
    <FooterWrap>
      <Container>
        <Grid>
          {/* Column 1 */}
          <Column>
            <h4>Code Nest</h4>
            <p>
              We build world-class software solutions that help businesses scale with clean UI, strong engineering & premium digital experiences.
            </p>

            <SocialRow>
              {/* Replace href="#" with your real social links */}
              <SocialIcon href="https://www.facebook.com/profile.php?id=61580032506453" target="_blank" rel="noreferrer"><FacebookIcon /></SocialIcon>
              <SocialIcon href="https://twitter.com/" target="_blank" rel="noreferrer"><TwitterIcon /></SocialIcon>
              <SocialIcon href="https://instagram.com/" target="_blank" rel="noreferrer"><InstagramIcon /></SocialIcon>
              <SocialIcon href="https://www.linkedin.com/company/codenestllc/" target="_blank" rel="noreferrer"><LinkedinIcon /></SocialIcon>
            </SocialRow>
          </Column>

          {/* Column 2 */}
          <Column>
            <h4>Quick Links</h4>
            <LinkList>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/challenges">Challenges</a></li>
              <li><a href="/contact">Contact</a></li>
            </LinkList>
          </Column>

          {/* Column 3 */}
          <Column>
            <h4>Contact</h4>
            <p>📍 1209 MOUNTAIN ROAD PL NE
                  STE R ALBUQUERQUE, NM 87110</p>
            <p>📞 +1 805 399 2436</p>
            <p>📧 contact@codenest.us.com</p>
          </Column>

          {/* Column 4 */}
          <Column>
            <h4>Newsletter</h4>
            <p>Stay updated with our latest services & insights.</p>
            <NewsletterWrap>
              <input type="text" placeholder="Enter your email" />
              <button>Join</button>
            </NewsletterWrap>
          </Column>
        </Grid>

        <BottomBar>© {new Date().getFullYear()} Code Nest — All Rights Reserved.</BottomBar>
      </Container>
    </FooterWrap>
  );
}
