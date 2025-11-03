import styled from "styled-components";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Hero from "./Hero";
import NavBar from "./NavBar";
import Services from "./Services";

const Wrapper = styled.div`
  font-family: "Segoe UI", Arial, sans-serif;
  margin: 0;
  background: #f8f9fa;
  color: #333;
`;

function App() {
  return (
    <Wrapper>
      <NavBar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </Wrapper>
  );
}

export default App;
