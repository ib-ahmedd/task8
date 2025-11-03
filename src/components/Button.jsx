import styled from "styled-components";

const StyledButton = styled.button`
  background: #1e40af;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
`;
function Button({ type, title }) {
  return <StyledButton type={type}>{title}</StyledButton>;
}

export default Button;
