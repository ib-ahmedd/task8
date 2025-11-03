import styled from "styled-components";

const StyledFooter = styled.footer`
  background: #1e40af;
  color: white;
  padding: 25px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  font-size: 0.95rem;
`;

const LinksWrapper = styled.div`
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
`;

const Link = styled.a`
  color: white;
  text-decoration: none;
`;

function Footer() {
  return (
    <StyledFooter>
      <p>&copy; 2025 Apex Tech Solutions All rights reserved.</p>
      <LinksWrapper class="footer-links">
        <Link href="#about">About</Link>
        <Link href="#services">Services</Link>
        <Link href="#contact">Contact</Link>
      </LinksWrapper>
    </StyledFooter>
  );
}

export default Footer;
