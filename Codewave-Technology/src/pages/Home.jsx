import styled from "styled-components";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedBackground from "../components/AnimatedBackground";
import Section from "../components/Section";
import Counter from "../components/Counter";
import Footer from "../components/Footer";


const Wrap = styled.div`
  position: relative;
  z-index: 1;
  color: #eaf2ff;
`;

const Container = styled.div`
  max-width: 1130px;
  margin: 0 auto;
  padding: 0 px 28px;
`;

const Hero = styled.header`
  padding: 130px 0 84px;
  text-align: center;
`;

const H1 = styled(motion.h1)`
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 900;
  color: #ffffff;
  line-height: 1.05;
`;

const Sub = styled(motion.p)`
  color: #b9c6d6;
  margin: 20px auto 12px;
  font-size: clamp(16px, 1.9vw, 20px);
  max-width: 780px;
`;

const Tagline = styled.div`
  margin-top: 6px;
  font-weight: 700;
  color: #93c5fd;
  letter-spacing: 0.08em;
`;

const Ctas = styled.div`
  display: inline-flex;
  gap: 14px;
  margin-top: 22px;
`;

const Primary = styled(motion.button)`
  background: #2563eb;
  color: white;
  padding: 14px 26px;
  border-radius: 12px;
  cursor: pointer;
  border: none;
  font-weight: 700;
`;

const Ghost = styled(motion.button)`
  background: transparent;
  color: #93c5fd;
  border: 2px solid #3b82f6;
  padding: 14px 26px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 700;
`;

const KPIs = styled.div`
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;

  div {
    background: rgba(255,255,255,0.09);
    padding: 22px;
    border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.12);
  }

  h3 { font-size: 30px; margin: 0; }
  p { color: #b8c3cf; margin-top: 6px; font-size: 15px; }
`;

const SectionTitle = styled.h2`
  font-size: 38px;
  font-weight: 900;
  margin-bottom: 22px;
  color: #ffffff;
  text-align: center;
`;

const P = styled.p`
  color: #cdd7e5;
  line-height: 1.75;
  font-size: 17px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(260px,1fr));
  gap: 28px;
`;

const Card = styled(motion.div)`
  background: rgba(255,255,255,0.08);
  padding: 22px;
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.12);
  h4 { font-size: 20px; margin: 0 0 10px; }
  p { color: #cdd7e5; font-size: 15px; line-height: 1.6; }
`;

const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
  gap: 22px;
`;


const CTABox = styled.div`
  margin: 80px auto 120px;
  background: linear-gradient(135deg, rgba(37,99,235,0.25), rgba(124,58,237,0.25));
  border: 1px solid rgba(255,255,255,0.12);
  padding: 48px 24px;
  border-radius: 24px;
  text-align: center;
  h2 { font-size: 34px; font-weight: 900; }
  p { max-width: 720px; margin: 30px auto 26px; color: #d0dae7; line-height: 1.7; }
`;
 const ScrollerWrapper = styled.div`
  overflow: hidden;
  width: 100%;
  margin-top: 30px;
`;

const Scroller = styled.div`
  display: flex;
  gap: 26px;
  width: max-content;
  animation: scroll 28s linear infinite;

  &:hover {
    animation-play-state: paused;
  }

  @keyframes scroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
`;

const Testimonial = styled.div`
  flex: 0 0 420px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  padding: 26px;
  border-radius: 20px;
  backdrop-filter: blur(5px);

  p {
    color: #eaf2ff;
    font-size: 17px;
    line-height: 1.7;
  }

  span {
    display: block;
    margin-top: 12px;
    color: #60a5fa;
    font-weight: 700;
  }
`;
const ExpertiseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 26px;
  margin-top: 40px;
`;

const ExpertiseCard = styled.div`
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  display: flex;
  padding: 22px;
  backdrop-filter: blur(6px);
  transition: 0.3s;
  align-items: flex-start;

  &:hover {
    transform: translateY(-6px);
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(59, 130, 246, 0.4);
  }
`;

const Accent = styled.div`
  width: 6px;
  height: 100%;
  background: linear-gradient(180deg, #3b82f6, #9333ea);
  border-radius: 12px;
  margin-right: 16px;
`;

const Content = styled.div`
  h3 {
    font-size: 22px;
    font-weight: 800;
    color: #ffffff;
    margin-bottom: 8px;
  }

  p {
    color: #cdd6e5;
    font-size: 16px;
    line-height: 1.6;
  }
`;




export default function Home() {

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0,300], [0, -20]);
  const y2 = useTransform(scrollY, [0,300], [0, -12]);

  return (
    <>
      <AnimatedBackground />

      <Wrap>
        {/* ================= HERO ================= */}
        <Container>
          <Hero>
            <H1 style={{ y: y1 }}>Building Powerful Digital Solutions for Modern Businesses.</H1>

            <Sub style={{ y: y2 }}>
              Delivering high-performance web applications, scalable software products and intelligent digital experiences.
            </Sub>

            <Tagline>Innovate. Build. Transform.</Tagline>

            <Ctas>
              <Primary whileHover={{ scale:1.06 }}>Start Your Project</Primary>
              <Ghost whileHover={{ scale:1.06 }}>Explore Our Services</Ghost>
            </Ctas>

            <KPIs>
              <div><h3><Counter to={30} suffix="+" /></h3><p>Experienced Engineers</p></div>
              <div><h3><Counter to={100} suffix="%" /></h3><p>Client Satisfaction</p></div>
              <div><h3><Counter to={7} /></h3><p>Core Solutions</p></div>
            </KPIs>
          </Hero>
        </Container>

        {/* ================= WHY CHOOSE US ================= */}
        <Container>
          <Section>
            <SectionTitle>WHY CHOOSE US</SectionTitle>
            <P>
              We follow industry-standard development practices, offer end-to-end product development,
              leverage a strong engineering team, adopt modern technologies and maintain a client-focused approach.
            </P>

           <Grid>
  <Card whileHover={{ scale:1.03 }}>
    <h4>Industry-Standard Development Practices</h4>
    <p>We follow scalable architecture, tested workflows and robust coding standards.</p>
  </Card>

  <Card whileHover={{ scale:1.03 }}>
    <h4>End-to-End Product Development</h4>
    <p>UI/UX, backend, testing, deployment — all done under one team.</p>
  </Card>

  <Card whileHover={{ scale:1.03 }}>
    <h4>Experienced Engineering Team</h4>
    <p>Built by engineers with real-world expertise and strong problem-solving ability.</p>
  </Card>

  <Card whileHover={{ scale:1.03 }}>
    <h4>Modern Tech Stack</h4>
    <p>Using the latest technologies for performance, security, and scalability.</p>
  </Card>

  <Card whileHover={{ scale:1.03 }}>
    <h4>Client-Focused Approach</h4>
    <p>Transparent, timely communication and proper delivery milestones.</p>
  </Card>

  {/* NEW 3 POINTS */}
  <Card whileHover={{ scale:1.03 }}>
    <h4>Scalable Architecture</h4>
    <p>We design systems that grow as your business grows — without performance drops.</p>
  </Card>

  <Card whileHover={{ scale:1.03 }}>
    <h4>Security First Mindset</h4>
    <p>We implement secure coding, encrypted data handling, and vulnerability protection.</p>
  </Card>

  <Card whileHover={{ scale:1.03 }}>
    <h4>Proven Delivery Model</h4>
    <p>Consistent delivery based on agile processes and structured weekly updates.</p>
  </Card>
</Grid>

          </Section>
        </Container>

        {/* ================= FEATURED SOLUTIONS ================= */}
        <Container style={{ marginTop: "55px" }}>
          <Section>
            <SectionTitle>TYPES OF FEATURED SOLUTIONS</SectionTitle>

           <Grid>
  {[
    "Custom Web Applications",
    "Enterprise Software Solutions",
    "E-Commerce Platforms",
    "SaaS Products",
    "Mobile-Responsive Interfaces",
    "Cloud-Integrated Systems",
    "AI Automation Tools",        // NEW ITEM 1
    "Custom API Development"      // NEW ITEM 2
  ].map(item => (
    <Card key={item} whileHover={{ scale:1.03 }}>
      <h4>{item}</h4>
      
    </Card>
  ))}
</Grid>

          </Section>
        </Container>

        {/* ================= OUR EXPERTISE ================= */}
{/* ================= OUR EXPERTISE ================= */}
<Container style={{ marginTop: "55px" }}>
  <Section>
    <SectionTitle>OUR EXPERTISE</SectionTitle>

    <ExpertiseGrid>
      <ExpertiseCard>
        <Accent />
        <Content>
          <h3>Full-Stack Engineering</h3>
          <p>
            High-performance frontend & backend systems built using modern, scalable technologies.
          </p>
        </Content>
      </ExpertiseCard>

      <ExpertiseCard>
        <Accent />
        <Content>
          <h3>UI / UX Design</h3>
          <p>
            Clean, intuitive digital experiences focused on clarity, usability, and visual appeal.
          </p>
        </Content>
      </ExpertiseCard>

      <ExpertiseCard>
        <Accent />
        <Content>
          <h3>Cloud Solutions</h3>
          <p>
            Deployment, CI/CD automation, and cloud-driven scalability for modern applications.
          </p>
        </Content>
      </ExpertiseCard>

      <ExpertiseCard>
        <Accent />
        <Content>
          <h3>Security-Focused Development</h3>
          <p>
            Secure architecture, encrypted workflows, and safe coding best practices.
          </p>
        </Content>
      </ExpertiseCard>

      <ExpertiseCard>
        <Accent />
        <Content>
          <h3>Performance Optimization</h3>
          <p>
            Faster load times, efficient resource usage, and ultra-responsive user interfaces.
          </p>
        </Content>
      </ExpertiseCard>

      <ExpertiseCard>
        <Accent />
        <Content>
          <h3>AI & Automation</h3>
          <p>
            Intelligent automation systems and AI-driven workflow enhancements.
          </p>
        </Content>
      </ExpertiseCard>
    </ExpertiseGrid>
  </Section>
</Container>

        {/* ================= TESTIMONIALS ================= */}
        {/* ================= CLIENT TESTIMONIALS SCROLLER ================= */}
<Container style={{ marginTop: "55px" }}>
  <Section>
    <SectionTitle>What Our Client Say</SectionTitle>

    <ScrollerWrapper>
      <Scroller>
        {[
          {
            text: "The team delivered a fully functional platform ahead of schedule with great clarity and structured workflow.",
            author: "Rahul M., Startup Founder"
          },
          {
            text: "Their UI/UX work significantly elevated our product. Highly professional team.",
            author: "Sanjana K., Product Manager"
          },
          {
            text: "Our operations improved massively with the custom software they built. Reliable and consistent delivery.",
            author: "Deepak S., Business Owner"
          },
          {
            text: "Exceptional technical skills and timely delivery. The best development partner we’ve worked with.",
            author: "Vikram R., CTO"
          },
          {
            text: "They quickly understood our requirements and delivered exactly what we needed.",
            author: "Anitha L., Project Lead"
          }
        ].map((t, i) => (
          <Testimonial key={i}>
            <p>"{t.text}"</p>
            <span>— {t.author}</span>
          </Testimonial>
        ))}

        {/* Duplicate for seamless infinite loop */}
        {[
          {
            text: "The team delivered a fully functional platform ahead of schedule with great clarity and structured workflow.",
            author: "Rahul M., Startup Founder"
          },
          {
            text: "Their UI/UX work significantly elevated our product. Highly professional team.",
            author: "Sanjana K., Product Manager"
          },
          {
            text: "Our operations improved massively with the custom software they built. Reliable and consistent delivery.",
            author: "Deepak S., Business Owner"
          },
          {
            text: "Exceptional technical skills and timely delivery. The best development partner we’ve worked with.",
            author: "Vikram R., CTO"
          },
          {
            text: "They quickly understood our requirements and delivered exactly what we needed.",
            author: "Anitha L., Project Lead"
          }
        ].map((t, i) => (
          <Testimonial key={"dup" + i}>
            <p>"{t.text}"</p>
            <span>— {t.author}</span>
          </Testimonial>
        ))}

      </Scroller>
    </ScrollerWrapper>
  </Section>
</Container>

        {/* ================= FINAL CTA ================= */}
        <Container>
          <Section>
            <CTABox>
              <h2>Start Your Software Project Today</h2>
              <p>
                Work with a skilled development team to build web applications, enterprise tools and scalable software solutions
                tailored to your business goals.
              </p>

              <div style={{ display:"flex", justifyContent:"center", gap:16 }}>
                <Primary whileHover={{ scale:1.06 }}>Start Your Project</Primary>
                <Ghost whileHover={{ scale:1.06 }}>Contact Us</Ghost>
              </div>
            </CTABox>
          </Section>
        </Container>
      <Footer /> 
      </Wrap>
    </>
  );
}
