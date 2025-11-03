import styled from "styled-components";
import NavLink from "./NavLink";

const Title = styled.h1`
  margin: 0;
  font-size: 1.6rem;
`;

const Header = styled.header`
  background: #1e40af;
  color: white;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;
`;

function NavBar() {
  const navlinksArray = [
    { href: "#home", title: "Home" },
    { href: "#about", title: "About" },
    { href: "#services", title: "Services" },
    { href: "#contact", title: "Contact" },
  ];
  return (
    <Header>
      <Title>Apex Tech Solutions</Title>
      <Nav>
        {navlinksArray.map((item) => (
          <NavLink key={item.title} {...item} />
        ))}
      </Nav>
    </Header>
  );
}

export default NavBar;
