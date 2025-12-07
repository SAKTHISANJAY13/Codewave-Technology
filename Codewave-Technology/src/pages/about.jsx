import styled from "styled-components";
import Section from "../components/Section";
import Footer from "../components/Footer";

const Wrap = styled.div`
  background: #0b0f17;
  color: #eaf2ff;
  padding: 110px 28px 120px;
  max-width: 1100px;
  margin: auto;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 50px;
  letter-spacing: 1px;
`;

const Heading = styled.h2`
  margin-top: 50px;
  margin-bottom: 14px;
  font-size: 30px;
  font-weight: 800;
  color: #ffffff;
  position: relative;
  padding-left: 12px;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 8px;
    width: 5px;
    height: 24px;
    background: linear-gradient(180deg, #3b82f6, #9333ea);
    border-radius: 10px;
  }
`;

const P = styled.p`
  font-size: 18px;
  line-height: 1.75;
  color: #cdd7e5;
  margin-bottom: 14px;
`;

const List = styled.ul`
  margin-top: 10px;
  margin-left: 20px;
  line-height: 1.8;

  li {
    color: #cdd7e5;
    font-size: 17px;
  }
`;

const SectionBox = styled.div`
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  padding: 28px;
  border-radius: 18px;
  margin-top: 20px;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 26px;
  margin-top: 18px;
`;

const TeamCard = styled.div`
  background: rgba(255,255,255,0.08);
  padding: 22px;
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.12);
  text-align: center;

  img {
    width: 100%;
    height: 170px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 12px;
  }

  h4 {
    font-size: 18px;
    margin-bottom: 6px;
    color: #eaf2ff;
  }

  p {
    font-size: 14px;
    color: #b8c3ce;
  }
`;

const CTABox = styled.div`
  margin-top: 80px;
  padding: 50px;
  text-align: center;
  background: linear-gradient(135deg, rgba(37,99,235,0.25), rgba(124,58,237,0.25));
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 24px;

  h2 {
    font-size: 36px;
    font-weight: 900;
  }

  p {
    margin-top: 10px;
    color: #d0d8e5;
    font-size: 18px;
  }

  button {
    margin-top: 20px;
    background: #2563eb;
    border: none;
    padding: 14px 28px;
    border-radius: 12px;
    font-weight: 700;
    cursor: pointer;
    color: white;
    font-size: 17px;
    transition: 0.3s;

    &:hover {
      background: #1d4ed8;
      transform: scale(1.05);
    }
  }
`;

export default function About() {
  return (
    <>
      <Wrap>
        <Section>

          <Title>About Us</Title>

          {/* WHO WE ARE */}
          <Heading>Who We Are</Heading>
          <SectionBox>
            <P>
              At CodeWave Technologies, we are a team of dedicated developers, designers,
              and technology professionals committed to building high-quality software solutions.
            </P>
            <P>
              Our company was founded with a clear mission — to help businesses achieve
              digital transformation through innovative and reliable software development.
            </P>
            <P>
              We specialize in bridging the gap between concept and execution by delivering
              scalable and performance-oriented products.
            </P>
            <P>
              With modern development practices and a focus on real business impact,
              we build solutions that solve real-world challenges effectively.
            </P>
          </SectionBox>

          {/* VISION */}
          <Heading>Our Vision</Heading>
          <SectionBox>
            <P>
              To become a leading technology partner for businesses worldwide, delivering
              innovative, scalable, and impactful digital solutions that empower organizations
              to grow and thrive.
            </P>
          </SectionBox>

          {/* MISSION */}
          <Heading>Our Mission</Heading>
          <SectionBox>
            <P>
              Our mission is to provide high-quality software development services through
              structured engineering, continuous improvement, and modern technology implementation.
            </P>
            <P>
              By collaborating with clients, understanding their goals, and applying
              best-practice methodologies, we deliver solutions that create long-term value.
            </P>
          </SectionBox>

          {/* WHAT WE DO */}
          <Heading>What We Do</Heading>
          <SectionBox>
            <List>
              <li>Custom Web Applications</li>
              <li>Enterprise Software Solutions</li>
              <li>E-Commerce Platforms</li>
              <li>SaaS Products</li>
              <li>Mobile-Responsive Interfaces</li>
              <li>Cloud-Integrated Systems</li>
            </List>
          </SectionBox>

          {/* TEAM */}
          <Heading>Our Team</Heading>
          <TeamGrid>
            <TeamCard>
              <img src="https://via.placeholder.com/300x170" />
              <h4>Member Name</h4>
              <p>Developer / Designer</p>
            </TeamCard>

            <TeamCard>
              <img src="https://via.placeholder.com/300x170" />
              <h4>Member Name</h4>
              <p>Developer / Designer</p>
            </TeamCard>

            <TeamCard>
              <img src="https://via.placeholder.com/300x170" />
              <h4>Member Name</h4>
              <p>Developer / Designer</p>
            </TeamCard>
          </TeamGrid>

          {/* CORE VALUES */}
          <Heading>Our Core Values</Heading>
          <SectionBox>
            <P>
              We believe in delivering reliable software through integrity,
              technical excellence, continuous innovation, and a commitment to
              empowering businesses with high-quality digital solutions.
            </P>
          </SectionBox>

          {/* CTA */}
          <CTABox>
            <h2>Call To Action</h2>
            <p>Enquiry Now</p>
            <button>Enquire Now</button>
          </CTABox>

        </Section>
      </Wrap>

      <Footer />
    </>
  );
}
