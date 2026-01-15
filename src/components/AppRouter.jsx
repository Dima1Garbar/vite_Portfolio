import {Route, Routes} from "react-router-dom";

import Home from "../home/Home.jsx"
import ExploreProject from "../explorePages/ExplorePage.jsx"
import ProjectCase from "../projectCase/ProjectCase.jsx"
import ContactPage from "../contactForm/ContactForm.jsx"

function AppRouter() {
  return (

    <Routes>
      <Route path='/' index element={<Home/>}/>
      <Route path='/explore' element={<ExploreProject/>}/>
      <Route path='/project' element={<ProjectCase/>}/>
      <Route path='/contact' element={<ContactPage/>}/>
    </Routes>
   
  )
}

export default AppRouter