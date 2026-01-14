import Navigation from "./components/Navigation.jsx"
import Home from "./home/Home.jsx"
import Cursor from './components/Cursor.jsx'
import ExplorePage from "./explorePages/ExplorePage.jsx"
import ProjectCase from "./projectCase/ProjectCase.jsx"
import ContactForm from "./contactForm/ContactForm.jsx"
import Footer from "./components/Footer.jsx"

import './styles/global.css'


function App() {
  return (
    <main className="app-background">
      <Cursor/>
      <Navigation/>
      <Home/>
      <ExplorePage/>
      <ProjectCase/>
      <ContactForm/>
      <Footer/> 
    </main>
  );
};

export default App;