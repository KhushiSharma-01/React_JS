import React from 'react'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import Home from "./components/Home";
import Bollywood from "./components/Bollywood";
import Hollywood from "./components/Hollywood"; 
import Food from "./components/Food";
import Fitness from "./components/Fitness";
import Navbar from "./components/Navbar";
import technology from "./components/Technology";


const App = () => {
  return (
    <>
      <BrowserRouter>

        <Navbar/>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bollywood" element={<bollywood />} />
            <Route path="/hollywood" element={<hollywood />} />
            <Route path="/food" element={<food />} />
            <Route path="/navbar" element={<navbar />} />
            <Route path="/technology" element={<technology />} />
            <Route path="/fitness" element={<fitness />} />
          </Routes>
      </BrowserRouter>
  </>
  )
}

export default App