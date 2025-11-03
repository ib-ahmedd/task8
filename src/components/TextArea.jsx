import styled from "styled-components";

const StyledTextarea = styled.textarea`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
  min-height: 100px;
  resize: vertical;
`;

function Textarea({ name, placeholder, value, handleChange }) {
  return (
    <StyledTextarea
      name={name}
      placeholder={placeholder}
      value={value}
      required
      onChange={handleChange}
    />
  );
}

return Textarea;
