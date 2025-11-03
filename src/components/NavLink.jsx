import styled from "styled-components";

const Link = styled.a`
  color: white;
  text-decoration: none;
  font-size: 1rem;
`;

function NavLink({ href, title }) {
  return <Link href={href}>{title}</Link>;
}

export default NavLink;
