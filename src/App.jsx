import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Team from "./components/Team";
import Biography from "./components/Biography";
import Stats from "./components/Stats";
import LatestPosts from "./components/LatestPosts";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Hero />
      <Navbar />
      <Portfolio />
      <Services />
      <Team />
      <Biography />
      <Stats />
      <LatestPosts />
      <Contact />
      <Footer />
    </>
  );
}

export default App;