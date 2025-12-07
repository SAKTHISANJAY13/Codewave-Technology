import styled from "styled-components";
import Section from "../components/Section";
import Footer from "../components/Footer";

const Wrap = styled.div`
  background: #0b0f17;
  color: #eaf2ff;
  padding: 110px 28px 120px;
  max-width: 1150px;
  margin: auto;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 50px;
`;

const Heading = styled.h2`
  margin-top: 50px;
  margin-bottom: 14px;
  font-size: 30px;
  font-weight: 800;
  padding-left: 12px;
  position: relative;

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

const Box = styled.div`
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.12);
  padding: 28px;
  border-radius: 18px;
  margin-top: 20px;
  line-height: 1.75;
`;

const List = styled.ul`
  margin-left: 20px;
  margin-top: 10px;

  li {
    font-size: 17px;
    color: #cdd7e5;
    line-height: 1.8;
  }
`;

export default function Collaborations() {
  return (
    <>
      <Wrap>
        <Section>

          <Title>Collaborations & Partnerships</Title>

          <Heading>Technology Collaborations</Heading>
          <Box>
            <p>
              We partner with tech companies, cloud vendors, and digital solution providers
              to integrate advanced tools, frameworks, and infrastructures into our software
              development process.
            </p>

            <List>
              <li>Joint development on high-performance applications</li>
              <li>Access to technical resources and cloud infrastructure</li>
              <li>Early adoption of new technologies and APIs</li>
              <li>Co-engineering initiatives for specialized solutions</li>
            </List>
          </Box>

          <Heading>Enterprise & Business Partnerships</Heading>
          <Box>
            <List>
              <li>Software development outsourcing</li>
              <li>Dedicated engineering teams</li>
              <li>Product engineering and modernization</li>
              <li>Business automation and workflow optimization</li>
              <li>Long-term technical support and maintenance</li>
            </List>
          </Box>

          <Heading>Startup & Product Partnerships</Heading>
          <Box>
            <List>
              <li>MVP development and rapid prototyping</li>
              <li>UI/UX design support for product launches</li>
              <li>SaaS & multi-tenant product architecture</li>
              <li>Continuous feature development and iteration cycles</li>
            </List>
          </Box>

        </Section>
      </Wrap>

      <Footer />
    </>
  );
}
