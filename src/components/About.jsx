import styled from "styled-components";

const Section = styled.section`
  text-align: center;
  padding: 40px 20px;
  background: white;
  max-width: 900px;
  margin: 30px auto;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

const Heading = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 10px;
`;

const Paragraph = styled.p`
  font-size: 1.05rem;
  color: #555;
  line-height: 1.6;
`;

function About() {
  return (
    <Section id="about" class="about">
      <Heading>About Us</Heading>
      <Paragraph>
        Apex Tech Solutions is a modern technology solutions provider helping
        businesses transform digitally. Our team of experienced developers,
        designers, and engineers deliver user-friendly, performance-driven
        solutions that scale with your needs.
      </Paragraph>
      <Paragraph>
        We specialize in building responsive websites, mobile apps, and cloud
        solutions that help organizations stay ahead of the competition. Our
        approach focuses on quality, performance, and security — ensuring that
        every solution we deliver is built to last.
      </Paragraph>
      <Paragraph>
        At Apex, we believe technology should empower people and simplify
        processes. That's why we work closely with our clients, understanding
        their goals and creating custom solutions that make a real impact on
        their business growth.
      </Paragraph>
    </Section>
  );
}

export default About;
