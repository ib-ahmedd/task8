import styled from "styled-components";

const TextInput = styled.input`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
`;

function Input({ type, name, value, placeholder, handleChange }) {
  return (
    <TextInput
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      required
      onChange={handleChange}
    />
  );
}

export default Input;
