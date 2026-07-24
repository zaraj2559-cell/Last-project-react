// import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Hero from './Components/Hero';
import Footer from './Components/Footer';


import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Manage from "./pages/Manage";
import Destination from "./pages/Destination";
import CheckIn from "./pages/CheckIn";
import FlightStatus from "./pages/FlightStatus";
import Explore from "./pages/Explore";
import Help from "./pages/Help";
import Contact from "./pages/Contact";


function App() {
  return (
    <>
      <Header/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/manage" element={<Manage />} />
       <Route path="/destination" element={<Destination/>} />
       <Route path="/checkin" element={<CheckIn />} />
        <Route path="/flightstatus" element={<FlightStatus />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/help" element={<Help />} />
        <Route path="/Contact" element={<Contact/>} />
     </Routes>
       
       <Footer/>

    </>
  )
}

export default App
