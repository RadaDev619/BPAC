
import React, { useState } from "react";
// Import components - Assuming paths are correct relative to UserHome.jsx
import AdoptForm from "./components/AdoptForm"; 
import PrivecyPolicy from "./components/privecypolicy"; 
import Profile from "./components/OwnerProfile"; 
import UserT from "./components/usertable"; 
import UserAdoptReqForm from "./components/UserAdoptReqForm"; // Renamed AdoptReq for clarity
import UHero from "./components/UserHerobanner"; 
import PetInfo from "./components/PetInfo"; 
import UPlist from "./components/UPlist"; 
import Ustats from "./components/Ustats"; 
import Navbar from "../Navbar";
import SPscroll from "../Shelter/SPscroll";
import {jwtDecode} from "jwt-decode";
import { useEffect } from "react";
import UserPets from "./components/UserPet"

function UserHome() {
  const [selectedPet, setSelectedPet] = useState(null); // State for the pet whose info is displayed
  const [petToAdopt, setPetToAdopt] = useState(null); // State for the pet being adopted
  const [showAdoptionForm, setShowAdoptionForm] = useState(false); // State to control form visibility
  const [userId, setUserId] = useState(null); // State to store user ID
  const [refreshTrigger, setRefreshTrigger] = useState(false);


    // Decode JWT on component mount
  useEffect(() => {
    const token = sessionStorage.getItem("token"); // Adjust key name if needed
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // Assuming your payload has `id`, `userId`, or similar
        console.log("Decoded token:", decoded);
        setUserId(decoded.id || decoded.userId);
      } catch (error) {
        console.error("Invalid JWT token:", error);
      }
    }
  }, []);


  // Handler called when a pet card is clicked in SPscroll
  const handlePetSelect = (pet) => {
    setSelectedPet(pet);
    setShowAdoptionForm(false); // Hide form if a new pet is selected
    setPetToAdopt(null); // Clear pet to adopt if a new pet card is clicked
  };

  // Handler called when 'Adopt Now' is clicked in PetInfo
  const handleAdoptClick = (pet) => {
    setPetToAdopt(pet); // Set the pet to be adopted
    setShowAdoptionForm(true); // Show the adoption form
    // Optionally hide PetInfo or scroll to form
    // setSelectedPet(null); // Option: Hide PetInfo when form shows
  };

  // Handler to close the adoption form (can be passed to UserAdoptReqForm)
  const handleCloseForm = () => {
      setShowAdoptionForm(false);
      setPetToAdopt(null);
      // Decide if you want to keep selectedPet visible or clear it too
      // setSelectedPet(null); 
  };

  return (
    <>
      <div>
        {/* <Navbar/> */}
        <UHero />
        {/* Pass the pet selection handler to SPscroll */}
        <SPscroll onPetClick={handlePetSelect} />
        {/* <UPlist/> */}
        
        {/* Conditionally render PetInfo only when a pet is selected AND the form is NOT shown */}
        {/* Pass the pet data and the adoption trigger handler */}
        {selectedPet && !showAdoptionForm && (
          <PetInfo pet={selectedPet} onAdoptNow={handleAdoptClick} />
        )}

        {/* Conditionally render UserAdoptReqForm only when showAdoptionForm is true */}
        {/* Pass the pet data to pre-fill the form and a close handler */}
        {showAdoptionForm && petToAdopt && (
          <UserAdoptReqForm userId={userId} pet={petToAdopt} onClose={handleCloseForm} onSuccess={() => setRefreshTrigger(prev => !prev)}/>
        )}
        {userId && <UserPets userId={userId} refreshTrigger={refreshTrigger}  />}
        {/* Conditionally render UPlist or other components as needed */}
        {/* Other components (conditionally rendered or always visible as needed) */}
        {/* {!showAdoptionForm && <AdoptReq/>} */}
        {/* <Ustats/> */}
        <UserT userId={userId} refreshTrigger={refreshTrigger} />
        {/* <AdoptForm/> */}
        {/* <PrivecyPolicy/> */}
        {/* < Profile/> */}
      </div>
    </>
  );
}

export default UserHome;

