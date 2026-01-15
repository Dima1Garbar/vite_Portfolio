import { useRef } from "react";
import Navigation from "./components/Navigation.jsx";
import Home from "./home/Home.jsx";
import Cursor from './components/Cursor.jsx';
import ExplorePage from "./explorePages/ExplorePage.jsx";
import ProjectCase from "./projectCase/ProjectCase.jsx";
import ContactForm from "./contactForm/ContactForm.jsx";
import Footer from "./components/Footer.jsx";

import './styles/global.css';

function App() {
  const homeRef = useRef(null);
  const exploreRef = useRef(null);
  const projectRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => {
    if (!ref?.current) return;
    const offset = 200
    const y = ref.current.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <main className="app-background">
      <Cursor />

      <Navigation
        onHome={() => scrollTo(homeRef)}
        onExplore={() => scrollTo(exploreRef)}
        onProject={() => scrollTo(projectRef)}
        onContact={() => scrollTo(contactRef)}
      />

      <Home ref={homeRef} />
      <ExplorePage ref={exploreRef} />
      <ProjectCase onLiveDemo={() => scrollTo(homeRef)} ref={projectRef} />
      <ContactForm ref={contactRef} />
      <Footer />
    </main>
  );
}

export default App;
