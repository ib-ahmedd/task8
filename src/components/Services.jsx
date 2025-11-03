import styled from "styled-components";
import ServiceCard from "./ServiceCard";

const Section = styled.section`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  max-width: 1200px;
  margin: 40px auto 60px;
  padding: 0 25px;
`;

function Services() {
  const servicesArray = [
    {
      id: 1,
      title: "Web Development",
      desc: "Responsive websites built with the latest technologies.",
    },
    {
      id: 2,
      title: "Mobile Apps",
      desc: "Cross-platform apps for Android and iOS devices.",
    },
    {
      id: 3,
      title: "UI/UX Design",
      desc: "Clean, modern, and user-friendly designs.",
    },
    {
      id: 4,
      title: "Cloud Solutions",
      desc: "Scalable, secure cloud architecture for your business.",
    },
    {
      id: 5,
      title: "SEO & Marketing",
      desc: "Optimize your online presence and reach a wider audience.",
    },
    {
      id: 6,
      title: "IT Consulting",
      desc: "Expert guidance to plan, build, and scale your tech strategy.",
    },
    {
      id: 7,
      title: "Cybersecurity",
      desc: "Protect your business with advanced security solutions.",
    },
    {
      id: 8,
      title: "Data Analytics",
      desc: "Turn data into actionable insights to make smarter decisions.",
    },
  ];

  return (
    <Section id="services" class="services">
      <>
        {servicesArray.map((item) => (
          <ServiceCard key={item.id} {...item} />
        ))}
      </>
    </Section>
  );
}

export default Services;
