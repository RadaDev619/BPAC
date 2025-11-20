
import React, { useState } from "react";
import VetH from "./VetHeroBanner"; // Assuming this is the Hero Banner
import VetPetTable from "./VetPet"; // Import the refactored table component
import PetMedUpdate from "./PetMedUpdate"; // Import the form component

function VetHome() {
  const [selectedPet, setSelectedPet] = useState(null);

  // Handler to set the selected pet when a row is clicked in VetPetTable
  const handlePetSelect = (pet) => {
    setSelectedPet(pet);
  };

  // Handler to close the PetMedUpdate form and go back to the table
  const handleCloseForm = () => {
    setSelectedPet(null);
  };

  return (
    <>
      {/* Render Hero Banner always */} 
      <VetH />

      {/* Conditionally render Pet Table or Pet Update Form */} 
      <div className="mt-8"> {/* Add some margin */} 
        {selectedPet ? (
          <PetMedUpdate petData={selectedPet} onClose={handleCloseForm} />
        ) : (
          <VetPetTable onPetSelect={handlePetSelect} />
        )}
      </div>
      
      {/* Commented out original components if no longer needed directly here */}
      {/* < Vstats /> */}
      {/* <PetForm /> */}
    </>
  );
}

export default VetHome;

