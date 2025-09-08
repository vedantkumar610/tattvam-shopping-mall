import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import FloorPlanViewer from './components/FloorPlan/FloorPlan';
import Amenities from './components/Amenities/Amenities';
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import Location from './components/Location/Location';
import Overview from './components/Overview/Overview';
import Price from './components/Price/Price';
import SitePlan from './components/Site Plan/SitePlan';
import ChatBot from './components/Chat Bot/ChatBot';

import Enquiry from './components/Enquiry/Enquiry';


function App() {


  return (  
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/overview" element={<Overview/>} />
        <Route path="/floor-plan" element={<FloorPlanViewer/>} />
        <Route path="/price" element={<Price/>} />
        <Route path="/site-plan" element={<SitePlan/>} />

        <Route path="/amenities" element={<Amenities />} /> 
        <Route path="/location" element={<Location/>}/>
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Enquiry/>

      <ChatBot/>
      <Footer/>
    </Router>

  );
}

export default App;
