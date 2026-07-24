import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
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
      <Navbar />
      <Hero />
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