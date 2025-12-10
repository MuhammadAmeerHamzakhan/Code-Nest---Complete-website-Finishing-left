import { useState } from "react";
import styled from "styled-components";
import { COLORS } from "../../styles/global";

const servicesData = [
  {
    title: "Web Design & Development",
    items: [
      { name: "WordPress", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Shopify", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Custom Web Websites", desc: "Lorem Ipsum is simply dummy text..." },
    ],
  },
  {
    title: "App Development",
    items: [
      { name: "iOS Apps", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Android Apps", desc: "Lorem Ipsum is simply dummy text..." },
    ],
  },
  {
    title: "Digital Marketing",
    items: [
      { name: "SEO", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Google Ads", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Social Media Campaigns", desc: "Lorem Ipsum is simply dummy text..." },
    ],
  },
  {
    title: "Managed Services & Virtual Assistance",
    items: [
      { name: "Website Maintenance", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Optimization", desc: "Lorem Ipsum is simply dummy text..." },
    ],
  },
  {
    title: "Creative Services",
    items: [
      { name: "Branding", desc: "Lorem Ipsum is simply dummy text..." },
      { name: "Graphic Design", desc: "Lorem Ipsum is simply dummy text..." },
    ],
  },
];

const ServicesPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Wrapper>
      <Left>
        <Title>
          Digital Solutions <br /> to Scale Your Business
        </Title>
        <Subtitle>
          Whether you need a website that converts, an app that engages, or marketing that grows revenue — Code Nest delivers.
        </Subtitle>
      </Left>

      <Right>
        {servicesData.map((section, index) => {
          const isOpen = openIndex === index;

          return (
            <Accordion key={index}>
              <AccordionHeader onClick={() => setOpenIndex(isOpen ? null : index)}>
                <span className={isOpen ? "open" : ""}>{isOpen ? "−" : "+"}</span>
                <h3>{section.title}</h3>
              </AccordionHeader>

              <AccordionBody open={isOpen}>
                <BodyInner>
                  <BodyLeft>
                    {section.items.map((item, i) => (
                      <div key={i} className="item">
                        <h4>{item.name}</h4>
                        <p>{item.desc}</p>
                      </div>
                    ))}
                  </BodyLeft>

                  <BodyRight>
                    <IconBox />
                  </BodyRight>
                </BodyInner>
              </AccordionBody>
            </Accordion>
          );
        })}
      </Right>
    </Wrapper>
  );
};

export default ServicesPage;

// ------------------- STYLES -------------------

const Wrapper = styled.section`
  display: grid;
  grid-template-columns: 40% 60%;
  padding: 80px 5%;
  background: #feffff;
  min-height: 100vh;
  gap: 40px;
`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Title = styled.h1`
  font-size: 48px;
  color: ${COLORS.darkGreen};
  margin-bottom: 20px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: ${COLORS.grey};
  max-width: 90%;
  line-height: 1.5;
`;

const Right = styled.div`
  border-left: 2px solid ${COLORS.lightGreen};
  padding-left: 40px;
`;

const Accordion = styled.div`
  margin-bottom: 30px;
`;

const AccordionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;

  span {
    font-size: 26px;
    color: ${COLORS.lightGreen};
    transition: transform 0.3s ease;
  }

  span.open {
    transform: rotate(180deg);
  }

  h3 {
    color: ${COLORS.darkGreen};
    font-size: 22px;
    font-weight: 600;
  }
`;

/* SMOOTH ACCORDION ANIMATION */
const AccordionBody: any = styled.div<{ open: boolean }>`
  max-height: ${({ open }) => (open ? "600px" : "0px")};
  opacity: ${({ open }) => (open ? 1 : 0)};
  overflow: hidden;
  transition: max-height 0.5s ease, opacity 0.4s ease;
`;

const BodyInner = styled.div`
  display: grid;
  grid-template-columns: 60% 40%;
  margin-top: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ccc;
`;

const BodyLeft = styled.div`
  .item {
    margin-bottom: 20px;

    h4 {
      color: ${COLORS.darkGreen};
      font-size: 18px;
    }

    p {
      color: ${COLORS.grey};
      font-size: 15px;
      margin-top: 5px;
    }
  }
`;

const BodyRight = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
`;

const IconBox = styled.div`
  width: 140px;
  height: 140px;
  background: ${COLORS.lightGreen};
  border-radius: 10px;
  opacity: 0.3;
`;
