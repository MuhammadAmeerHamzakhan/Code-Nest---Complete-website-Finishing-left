// src/components/sections/ContactForm.tsx
import React, { useState } from "react";
import styled from "styled-components";
import { COLORS } from "../../styles/global";
import { motion } from "framer-motion";

const Wrap = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 35px;
  align-items: start;
  padding: 30px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 18px;
  backdrop-filter: blur(12px);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled(motion.div)`
  background: rgba(255, 255, 255, 0.7);
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.07);

  h3 {
    margin: 0 0 6px;
    font-size: 26px;
    color: ${COLORS.darkGreen};
  }

  p {
    margin: 0 0 20px;
    color: #4b5d63;
  }
`;

const Input = styled(motion.input)`
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 14px;
  border-radius: 10px;
  border: 1px solid #dcdcdc;
  font-size: 15px;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${COLORS.lightGreen};
    box-shadow: 0px 0px 0px 3px rgba(43, 148, 95, 0.2);
  }
`;

const TextArea = styled(motion.textarea)`
  width: 100%;
  padding: 14px 16px;
  min-height: 130px;
  border-radius: 10px;
  border: 1px solid #dcdcdc;
  font-size: 15px;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${COLORS.lightGreen};
    box-shadow: 0px 0px 0px 3px rgba(43, 148, 95, 0.2);
  }
`;

const Button = styled(motion.button)`
  background: linear-gradient(135deg, #2b945f, #1f6e47);
  border: none;
  padding: 14px 20px;
  width: 100%;
  color: white;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  font-size: 16px;
  transition: 0.25s ease;
  box-shadow: 0 6px 18px rgba(43, 148, 95, 0.3);

  &:hover {
    background: white;
    color: ${COLORS.lightGreen};
    border: 2px solid ${COLORS.lightGreen};
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(43, 148, 95, 0.25);
  }

  &:active {
    transform: scale(0.97);
  }
`;

const SideInfo = styled(motion.div)`
  padding: 32px;
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #eee;
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.06);

  h4 {
    margin: 0 0 10px;
    font-size: 22px;
  }

  ol {
    padding-left: 18px;
    line-height: 1.8;
  }

  strong {
    font-size: 18px;
  }
`;

export default function ContactForm() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("lead", values);
    alert("Message sent successfully! (Demo)");
  };

  return (
    <Wrap
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {/* LEFT FORM PANEL */}
      <Panel
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h3>Contact Us / Request Estimation</h3>
        <p>Describe your request and tell me about your project idea.</p>

        <form onSubmit={submit}>
          <TextArea
            name="message"
            placeholder="Describe your project..."
            onChange={onChange}
            whileFocus={{ scale: 1.01 }}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <Input
              name="firstName"
              placeholder="First Name"
              onChange={onChange}
              whileFocus={{ scale: 1.01 }}
            />
            <Input
              name="lastName"
              placeholder="Last Name"
              onChange={onChange}
              whileFocus={{ scale: 1.01 }}
            />
          </div>

          <Input
            name="email"
            placeholder="Email"
            onChange={onChange}
            whileFocus={{ scale: 1.01 }}
          />

          <Input
            name="phone"
            placeholder="Phone (Optional)"
            onChange={onChange}
            whileFocus={{ scale: 1.01 }}
          />

          <div style={{ marginTop: 10 }}>
            <label>
              <input type="checkbox" /> I accept the Terms & Privacy Policy
            </label>
          </div>

          <div style={{ marginTop: 16 }}>
            <Button type="submit" whileTap={{ scale: 0.97 }}>
              Send Message
            </Button>
          </div>
        </form>
      </Panel>

      {/* RIGHT INFO PANEL */}
      <SideInfo
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h4>What happens next?</h4>
        <ol>
          <li>You will get a reply within 24 hours</li>
          <li>We clarify requirements</li>
          <li>We prepare an estimation</li>
          <li>We start partnership</li>
        </ol>

        <div style={{ marginTop: 18 }}>
          <strong>Code Nest Team</strong>
          <p>
            support@codenest.com <br />
            US: +1 773-644-8871
          </p>
        </div>
      </SideInfo>
    </Wrap>
  );
}
