import { useState } from "react";
import styled from "styled-components";
import Input from "./Input";
import Button from "./Button";

const Section = styled.section`
  background: white;
  max-width: 700px;
  margin: 20px auto 40px;
  padding: 30px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

const Heading = styled.h2`
  margin: 0;
  text-align: center;
  margin-bottom: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Textarea = styled.textarea`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
  min-height: 100px;
  resize: vertical;
`;

function Contact() {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setInputs((prev) => {
      return { ...prev, [name]: value };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Your message has been sent.");
    setInputs({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <Section id="contact" class="contact">
      <Heading>Contact Us</Heading>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          name="name"
          value={inputs.name}
          placeholder="Your name"
          required
          onChange={handleChange}
        />
        <Input
          type="email"
          name="email"
          value={inputs.email}
          placeholder="Your Email"
          required
          onChange={handleChange}
        />
        <Textarea
          name="message"
          placeholder="Your Message"
          value={inputs.message}
          required
          onChange={handleChange}
        />
        <Button type="submit" title={"Send Message"} />
      </Form>
    </Section>
  );
}

export default Contact;
