import React from 'react'
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import About from '../components/Aboutus';
import Buddy from '../components/buddies';
import PetList from '../components/PetList';
import Hero  from "../components/Herobanner"; 
import Info  from "../components/Info"; 
import Bot  from "../components/AboutBot"; 
import TrackTable  from "../components/applicationTracker"; 
import Stats  from "../components/Statistics"; 





export const Public = () => {
  return (
    <>
   <div >
  <Navbar/>
  <Hero/>
  <About />
  <Buddy/>
  <PetList/>
  <Info/>
  <Stats/>
  <Bot/>
  <TrackTable/>
  <Footer />

   
   
      
    </div>
    
    </>
    
  )
}
