import styled from "styled-components";
import { Link } from "react-router-dom";

const Foot = styled.footer`
  background: rgba(10, 14, 22, 0.9);
  padding: 50px 28px;
  border-top: 1px solid rgba(255,255,255,0.1);
  color: #cbd5e1;
  margin-top: 60px;
`;

const Container = styled.div`
  max-width: 1100px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
`;

const Title = styled.h3`
  color: #ffffff;
  font-size: 20px;
  margin-bottom: 12px;
  font-weight: 800;
`;

export default function Footer() {
  return (
    <Foot>
      <Container>
        <div>
          <Title>CodeWave Technologies</Title>
          <p>We build modern, scalable and high-performance digital solutions.</p>
        </div>

        <div>
          <Title>Quick Links</Title>
          <Link to="/">Home</Link><br/>
          <Link to="/about">About Us</Link><br/>
          <Link to="/services">Services</Link>
        </div>

        <div>
          <Title>Contact</Title>
          <p>Email: contact@codewave.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </Container>

      <p style={{ textAlign: "center", marginTop: 40, opacity: 0.6 }}>
        © 2025 CodeWave Technologies. All Rights Reserved.
      </p>
    </Foot>
  );
}
