import styled from "styled-components";

const Wrapper = styled.div`
  background: white;
  padding: 35px 25px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  min-height: 200px;
`;

const Heading = styled.h3`
  margin: 0;
  font-size: 1.5rem;
  margin-bottom: 15px;
`;
const Paragraph = styled.p`
  font-size: 1.1rem;
  color: #555;
  line-height: 1.5;
`;

function ServiceCard({ title, desc }) {
  return (
    <Wrapper class="service-card">
      <Heading>{title}</Heading>
      <Paragraph>{desc}</Paragraph>
    </Wrapper>
  );
}

export default ServiceCard;
