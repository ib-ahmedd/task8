import styled from "styled-components";

const StyledButtonedLink = styled.a`
  background: white;
  color: #1e40af;
  padding: 10px 20px;
  font-size: 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
`;
function ButtonedLink({ href, title }) {
  return <StyledButtonedLink href={href}>{title}</StyledButtonedLink>;
}

export default ButtonedLink;
