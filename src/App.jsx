import Navigation from "./Сomponents/Navigation.jsx"
import Home from "./Home/home.jsx"
import Cursor from './Сomponents/Cursor.jsx'
import ExplorePage from "./ExplorePages/explorePage.jsx"
import ProjectCase from "./ProjectCase/projectCase.jsx"

import './Styles/global.css'


function App() {
  return (
    <div className="app-background">
      <Cursor/>
      <Navigation/>
      <Home/>
      <ExplorePage/>
      <ProjectCase/>
    </div>
  );
};

export default App;