import styled from "styled-components";
import { Link } from "react-router-dom";


const Nav = styled.nav`
  background: rgba(10, 14, 22, 0.85);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding: 18px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const Logo = styled.h2`
  font-size: 24px;
  color: #ffffff;
  font-weight: 700;
`;

const Menu = styled.div`
  display: flex;
  gap: 26px;

  a {
    color: #c9d3df;
    text-decoration: none;
    font-size: 16px;
    transition: 0.25s;

    &:hover {
      color: #ffffff;
    }
  }
`;
 

export default function Navbar() {
  return (
    <Nav>
        <Logo> CodeWave Technologies </Logo>
      <Menu>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/services">Services</Link>
        <Link to="/collaborations">Collaborations</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact Us</Link>

      </Menu>
    </Nav>
  );
}
