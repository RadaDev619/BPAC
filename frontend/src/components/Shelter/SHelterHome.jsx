import React from "react";
import ShelterH  from "../Shelter/ShelterHeroBanner"; 
import PetCreationForm from "./PetCreationForm";
import SC from "./SPscroll";
import SPlist from "./SPetlist";
import Utracker from "../User/components/Utracker";


function SHelterHome() {
  return (
    <>
      <div>
        <ShelterH />
         <SC />
        <PetCreationForm />
        <Utracker/>
      </div>
    </>
  );
}

export default SHelterHome;
