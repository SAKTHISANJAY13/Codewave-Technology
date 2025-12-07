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
  letter-spacing: 1px;
`;

const Heading = styled.h2`
  margin-top: 50px;
  margin-bottom: 14px;
  font-size: 30px;
  font-weight: 800;
  color: #ffffff;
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

const Grid = styled.div`
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 26px;
`;

const Card = styled.div`
  background: rgba(255,255,255,0.07);
  padding: 26px;
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.12);
  transition: 0.3s;
  backdrop-filter: blur(6px);

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(59,130,246,0.4);
    background: rgba(255,255,255,0.12);
  }

  h3 {
    font-size: 22px;
    margin-bottom: 10px;
    color: #ffffff;
  }

  p {
    font-size: 16px;
    color: #cbd5e1;
    line-height: 1.6;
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

export default function Services() {
  return (
    <>
      <Wrap>
        <Section>
          <Title>Our Services</Title>

          <Heading>What We Offer</Heading>

          <Grid>
            <Card>
              <h3>Custom Software Development</h3>
              <p>End-to-end scalable applications built for your business.</p>
            </Card>

            <Card>
              <h3>Web App Development</h3>
              <p>Modern, responsive, high-performance web applications.</p>
            </Card>

            <Card>
              <h3>UI/UX Design</h3>
              <p>Clean and intuitive designs for better user experience.</p>
            </Card>

            <Card>
              <h3>Cloud Deployment</h3>
              <p>Hosting, CI/CD pipelines, and cloud optimization.</p>
            </Card>

            <Card>
              <h3>API & Backend Systems</h3>
              <p>Fast, secure, and scalable backend services.</p>
            </Card>

            <Card>
              <h3>Automation & Integrations</h3>
              <p>Smooth integrations with third-party services & tools.</p>
            </Card>
          </Grid>

          <CTABox>
            <h2>Need a Custom Solution?</h2>
            <p>Let’s build a high-performance software solution tailored to your business needs.</p>
            <button>Enquire Now</button>
          </CTABox>

        </Section>
      </Wrap>

      <Footer />
    </>
  );
}
