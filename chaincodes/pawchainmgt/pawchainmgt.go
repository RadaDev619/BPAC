package main

import (
	"encoding/json"
	"fmt"
	"time"

	"github.com/hyperledger/fabric-contract-api-go/contractapi"
)

// Define key prefixes for different asset types
const (
	PetPrefix             = "PET"
	AdoptionRequestPrefix = "ADOPTION_REQUEST"
)

// Organization MSP IDs
const (
	ShelterMSP = "ShelterMSP"
	AdopterMSP = "AdopterMSP"
	VetMSP     = "VetMSP"
)

// PetAdoptionContract provides functions for managing pet adoption
type PetAdoptionContract struct {
	contractapi.Contract
}

// Pet represents a pet in the system
type Pet struct {
	ID             string      `json:"id"`
	Name           string      `json:"name"`
	Age            string      `json:"age"`
	Breed          string      `json:"breed"`
	Type           string      `json:"type"`
	Gender         string      `json:"gender"`
	Location       string      `json:"location"`
	Description    string      `json:"description"`
	ImageURL       string      `json:"imageUrl"`
	MedicalHistory MedicalInfo `json:"medicalHistory"`
	ShelterInfo    ShelterInfo `json:"shelterInfo"`
	Status         string      `json:"status"`
	OwnerCID       string      `json:"ownerCid"`
	CreatedAt      string      `json:"createdAt"`
	UpdatedAt      string      `json:"updatedAt"`
	DocType		   string      `json:"docType"` // Used to differentiate asset types in the ledger
}

// MedicalInfo contains medical information about a pet
type MedicalInfo struct {
	Vaccinated   bool   `json:"vaccinated"`
	Dewormed     bool   `json:"dewormed"`
	HealthIssues string `json:"healthIssues"`
}

// ShelterInfo contains information about the shelter
type ShelterInfo struct {
	ID       string `json:"id"`
	Name     string `json:"name"`
	Location string `json:"location"`
}

// AdopterInfo contains information about the adopter
type AdopterInfo struct {
	Name         string `json:"name"`
	CID          string `json:"cid"`
	Address      string `json:"address"`
	ContactPhone string `json:"contactPhone"`
	Email        string `json:"email"`
	HousingType  string `json:"housingType"`
	HasYard      bool   `json:"hasYard"`
}

// AdoptionRequest represents an adoption request
type AdoptionRequest struct {
	ID                 string      `json:"id"`
	PetID              string      `json:"petId"`
	AdopterInfo        AdopterInfo `json:"adopterInfo"`
	ReasonsForAdoption string      `json:"reasonsForAdoption"`
	Documents          []string    `json:"documents"`
	Status             string      `json:"status"`
	CreatedAt          string      `json:"createdAt"`
	UpdatedAt          string      `json:"updatedAt"`
	ReviewedBy         string      `json:"reviewedBy"`
	ReviewedAt         string      `json:"reviewedAt"`
	Comments           string      `json:"comments"`
	DocType			   string      `json:"docType"` 
}


// ==================== Access Control Functions ====================

// IsCallerShelter checks if the caller is from Shelter organization
func (s *PetAdoptionContract) IsCallerShelter(ctx contractapi.TransactionContextInterface) (bool, error) {
	clientIdentity := ctx.GetClientIdentity()
	mspID, err := clientIdentity.GetMSPID()
	if err != nil {
		return false, fmt.Errorf("error getting MSP ID: %v", err)
	}
	return mspID == ShelterMSP, nil
}

// IsCallerAdopter checks if the caller is from Adopter organization
func (s *PetAdoptionContract) IsCallerAdopter(ctx contractapi.TransactionContextInterface) (bool, error) {
	clientIdentity := ctx.GetClientIdentity()
	mspID, err := clientIdentity.GetMSPID()
	if err != nil {
		return false, fmt.Errorf("error getting MSP ID: %v", err)
	}
	return mspID == AdopterMSP, nil
}

// IsCallerVet checks if the caller is from Vet organization
func (s *PetAdoptionContract) IsCallerVet(ctx contractapi.TransactionContextInterface) (bool, error) {
	clientIdentity := ctx.GetClientIdentity()
	mspID, err := clientIdentity.GetMSPID()
	if err != nil {
		return false, fmt.Errorf("error getting MSP ID: %v", err)
	}
	return mspID == VetMSP, nil
}

// InitLedger initializes the ledger
func (s *PetAdoptionContract) InitLedger(ctx contractapi.TransactionContextInterface) error {
	fmt.Println("InitLedger: Initializing the ledger")
	return nil
}

// ==================== Pet Management Functions ====================

// CreatePet creates a new pet record (Shelter only)
func (s *PetAdoptionContract) CreatePet(ctx contractapi.TransactionContextInterface, id, name, age, breed, petType, gender, location, description, imageURL, medicalHistoryJSON, shelterInfoJSON string) error {
	isShelter, err := s.IsCallerShelter(ctx)
	if err != nil {
		return fmt.Errorf("error checking caller role: %v", err)
	}
	if !isShelter {
		return fmt.Errorf("only shelter organization can create pets")
	}

	// Check if pet already exists
	petKey := fmt.Sprintf("%s_%s", PetPrefix, id)
	existingPetJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if existingPetJSON != nil {
		return fmt.Errorf("pet with ID %s already exists", id)
	}

	// Parse medical history and shelter info
	var medicalHistory MedicalInfo
	err = json.Unmarshal([]byte(medicalHistoryJSON), &medicalHistory)
	if err != nil {
		return fmt.Errorf("failed to unmarshal medical history: %v", err)
	}

	var shelterInfo ShelterInfo
	err = json.Unmarshal([]byte(shelterInfoJSON), &shelterInfo)
	if err != nil {
		return fmt.Errorf("failed to unmarshal shelter info: %v", err)
	}

	// Create pet object
	currentTime := time.Now().Format(time.RFC3339)
	pet := Pet{
		ID:             id,
		Name:           name,
		Age:            age,
		Breed:          breed,
		Type:           petType,
		Gender:         gender,
		Location:       location,
		Description:    description,
		ImageURL:       imageURL,
		MedicalHistory: medicalHistory,
		ShelterInfo:    shelterInfo,
		Status:         "available",
		OwnerCID:	   	"", // Initially no owner
		CreatedAt:      currentTime,
		UpdatedAt:      currentTime,
		DocType:        PetPrefix, // Set docType for differentiation
	}

	// Save pet to ledger
	petJSON, err := json.Marshal(pet)
	if err != nil {
		return fmt.Errorf("failed to marshal pet: %v", err)
	}

	return ctx.GetStub().PutState(petKey, petJSON)
}

// UpdatePet updates an existing pet record (Shelter only)
func (s *PetAdoptionContract) UpdatePet(ctx contractapi.TransactionContextInterface, id, petDataJSON string) error {
	isShelter, err := s.IsCallerShelter(ctx)
	if err != nil {
		return fmt.Errorf("error checking caller role: %v", err)
	}
	if !isShelter {
		return fmt.Errorf("only shelter organization can update pets")
	}

	// Get the pet
	petKey := fmt.Sprintf("%s_%s", PetPrefix, id)
	petJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if petJSON == nil {
		return fmt.Errorf("pet with ID %s does not exist", id)
	}

	// Parse existing pet
	var existingPet Pet
	err = json.Unmarshal(petJSON, &existingPet)
	if err != nil {
		return fmt.Errorf("failed to unmarshal pet: %v", err)
	}

	// Parse update data
	var updateData map[string]interface{}
	err = json.Unmarshal([]byte(petDataJSON), &updateData)
	if err != nil {
		return fmt.Errorf("failed to unmarshal update data: %v", err)
	}

	// Apply updates
	if name, ok := updateData["name"].(string); ok {
		existingPet.Name = name
	}
	if age, ok := updateData["age"].(string); ok {
		existingPet.Age = age
	}
	if breed, ok := updateData["breed"].(string); ok {
		existingPet.Breed = breed
	}
	if petType, ok := updateData["type"].(string); ok {
		existingPet.Type = petType
	}
	if gender, ok := updateData["gender"].(string); ok {
		existingPet.Gender = gender
	}
	if location, ok := updateData["location"].(string); ok {
		existingPet.Location = location
	}
	if description, ok := updateData["description"].(string); ok {
		existingPet.Description = description
	}
	if imageURL, ok := updateData["imageUrl"].(string); ok {
		existingPet.ImageURL = imageURL
	}

	// Update timestamp
	existingPet.UpdatedAt = time.Now().Format(time.RFC3339)

	// Save updated pet to ledger
	updatedPetJSON, err := json.Marshal(existingPet)
	if err != nil {
		return fmt.Errorf("failed to marshal updated pet: %v", err)
	}

	return ctx.GetStub().PutState(petKey, updatedPetJSON)
}

// UpdatePetMedicalHistory updates medical history of a pet (Vet only)
func (s *PetAdoptionContract) UpdatePetMedicalHistory(ctx contractapi.TransactionContextInterface, id, medicalHistoryJSON string) error {
	isVet, err := s.IsCallerVet(ctx)
	if err != nil {
		return fmt.Errorf("error checking caller role: %v", err)
	}
	if !isVet {
		return fmt.Errorf("only vet organization can update medical history")
	}

	// Get the pet
	petKey := fmt.Sprintf("%s_%s", PetPrefix, id)
	petJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if petJSON == nil {
		return fmt.Errorf("pet with ID %s does not exist", id)
	}

	var pet Pet
	err = json.Unmarshal(petJSON, &pet)
	if err != nil {
		return fmt.Errorf("failed to unmarshal pet: %v", err)
	}

	// Parse medical history
	var medicalHistory MedicalInfo
	err = json.Unmarshal([]byte(medicalHistoryJSON), &medicalHistory)
	if err != nil {
		return fmt.Errorf("failed to unmarshal medical history: %v", err)
	}

	// Update medical history
	pet.MedicalHistory = medicalHistory
	pet.UpdatedAt = time.Now().Format(time.RFC3339)

	// Save updated pet to ledger
	updatedPetJSON, err := json.Marshal(pet)
	if err != nil {
		return fmt.Errorf("failed to marshal updated pet: %v", err)
	}

	return ctx.GetStub().PutState(petKey, updatedPetJSON)
}

// GetPet retrieves a pet by ID
func (s *PetAdoptionContract) GetPet(ctx contractapi.TransactionContextInterface, id string) (*Pet, error) {
	petKey := fmt.Sprintf("%s_%s", PetPrefix, id)
	petJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		return nil, fmt.Errorf("failed to read from world state: %v", err)
	}
	if petJSON == nil {
		return nil, fmt.Errorf("pet with ID %s does not exist", id)
	}

	var pet Pet
	err = json.Unmarshal(petJSON, &pet)
	if err != nil {
		return nil, fmt.Errorf("failed to unmarshal pet: %v", err)
	}

	return &pet, nil
}

// GetAllPets retrieves all pets with optional status filter
func (s *PetAdoptionContract) GetAllPets(ctx contractapi.TransactionContextInterface, status string) ([]*Pet, error) {
	// Create a range query for all pets
	resultsIterator, err := ctx.GetStub().GetStateByRange(PetPrefix+"_", PetPrefix+"_z")
	if err != nil {
		return nil, fmt.Errorf("failed to get state by range: %v", err)
	}
	defer resultsIterator.Close()

	var pets []*Pet
	for resultsIterator.HasNext() {
		queryResponse, err := resultsIterator.Next()
		if err != nil {
			return nil, fmt.Errorf("failed to get next result: %v", err)
		}

		var pet Pet
		err = json.Unmarshal(queryResponse.Value, &pet)
		if err != nil {
			return nil, fmt.Errorf("failed to unmarshal pet: %v", err)
		}

		// If status filter is provided, only include pets with matching status
		if status == "" || pet.Status == status {
			pets = append(pets, &pet)
		}
	}

	return pets, nil
}

// GetAllPetsUnfiltered retrieves all pets without applying any status filter
func (s *PetAdoptionContract) GetAllPetsUnfiltered(ctx contractapi.TransactionContextInterface) ([]*Pet, error) {
	// Create a range query for all pets
	resultsIterator, err := ctx.GetStub().GetStateByRange(PetPrefix+"_", PetPrefix+"_z")
	if err != nil {
		return nil, fmt.Errorf("failed to get state by range: %v", err)
	}
	defer resultsIterator.Close()

	var pets []*Pet
	for resultsIterator.HasNext() {
		queryResponse, err := resultsIterator.Next()
		if err != nil {
			return nil, fmt.Errorf("failed to get next result: %v", err)
		}

		var pet Pet
		err = json.Unmarshal(queryResponse.Value, &pet)
		if err != nil {
			return nil, fmt.Errorf("failed to unmarshal pet: %v", err)
		}

		pets = append(pets, &pet)
	}

	return pets, nil
}
// QueryPetsByOwnerCID retrieves all pets owned by a specific CID using GetStateByRange
func (s *PetAdoptionContract) QueryPetsByOwnerCID(ctx contractapi.TransactionContextInterface, ownerCID string) ([]*Pet, error) {
    // Empty strings will retrieve the full range of keys
    resultsIterator, err := ctx.GetStub().GetStateByRange("", "")
    if err != nil {
        return nil, fmt.Errorf("failed to get state by range: %v", err)
    }
    defer resultsIterator.Close()

    var pets []*Pet
    for resultsIterator.HasNext() {
        queryResponse, err := resultsIterator.Next()
        if err != nil {
            return nil, fmt.Errorf("failed to iterate state: %v", err)
        }

        var pet Pet
        err = json.Unmarshal(queryResponse.Value, &pet)
        if err != nil {
            fmt.Printf("Warning: failed to unmarshal pet %s: %v\n", queryResponse.Key, err)
            continue
        }

        // Filter by docType and ownerCID
        if pet.DocType == PetPrefix && pet.OwnerCID == ownerCID {
            pets = append(pets, &pet)
        }
    }

    return pets, nil
}


// DeletePet deletes a pet by ID (Shelter only)
func (s *PetAdoptionContract) DeletePet(ctx contractapi.TransactionContextInterface, id string) error {
	isShelter, err := s.IsCallerShelter(ctx)
	if err != nil {
		return fmt.Errorf("error checking caller role: %v", err)
	}
	if !isShelter {
		return fmt.Errorf("only shelter organization can delete pets")
	}

	// Get the pet
	petKey := fmt.Sprintf("%s_%s", PetPrefix, id)
	petJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if petJSON == nil {
		return fmt.Errorf("pet with ID %s does not exist", id)
	}

	// Parse pet
	var pet Pet
	err = json.Unmarshal(petJSON, &pet)
	if err != nil {
		return fmt.Errorf("failed to unmarshal pet: %v", err)
	}

	// Check if pet has pending adoption requests
	if pet.Status == "pending" {
		return fmt.Errorf("cannot delete pet with ID %s as it has pending adoption requests", id)
	}

	// Delete pet
	return ctx.GetStub().DelState(petKey)
}

// ==================== Adoption Request Functions ====================

// CreateAdoptionRequest creates a new adoption request (Adopter only)
func (s *PetAdoptionContract) CreateAdoptionRequest(ctx contractapi.TransactionContextInterface, id, petID, adopterInfoJSON, reasonsForAdoption, documentsJSON string) error {
	isAdopter, err := s.IsCallerAdopter(ctx)
	if err != nil {
		return fmt.Errorf("error checking caller role: %v", err)
	}
	if !isAdopter {
		return fmt.Errorf("only adopter organization can create adoption requests")
	}

	// Check if request already exists
	requestKey := fmt.Sprintf("%s_%s", AdoptionRequestPrefix, id)
	existingRequestJSON, err := ctx.GetStub().GetState(requestKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if existingRequestJSON != nil {
		return fmt.Errorf("adoption request with ID %s already exists", id)
	}

	// Check if pet exists and is available
	petKey := fmt.Sprintf("%s_%s", PetPrefix, petID)
	petJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if petJSON == nil {
		return fmt.Errorf("pet with ID %s does not exist", petID)
	}

	var pet Pet
	err = json.Unmarshal(petJSON, &pet)
	if err != nil {
		return fmt.Errorf("failed to unmarshal pet: %v", err)
	}

	if pet.Status != "available" {
		return fmt.Errorf("pet with ID %s is not available for adoption", petID)
	}

	// Parse adopter info and documents
	var adopterInfo AdopterInfo
	err = json.Unmarshal([]byte(adopterInfoJSON), &adopterInfo)
	if err != nil {
		return fmt.Errorf("failed to unmarshal adopter info: %v", err)
	}

	var documents []string
	err = json.Unmarshal([]byte(documentsJSON), &documents)
	if err != nil {
		return fmt.Errorf("failed to unmarshal documents: %v", err)
	}

	// Create adoption request
	currentTime := time.Now().Format(time.RFC3339)
	adoptionRequest := AdoptionRequest{
		ID:                 id,
		PetID:              petID,
		AdopterInfo:        adopterInfo,
		ReasonsForAdoption: reasonsForAdoption,
		Documents:          documents,
		Status:             "pending",
		CreatedAt:          currentTime,
		UpdatedAt:          currentTime,
		ReviewedBy:         "",
		ReviewedAt:         "",
		Comments:           "",
		DocType:            AdoptionRequestPrefix, // Set docType for differentiation
	}

	// Save adoption request to ledger
	adoptionRequestJSON, err := json.Marshal(adoptionRequest)
	if err != nil {
		return fmt.Errorf("failed to marshal adoption request: %v", err)
	}

	err = ctx.GetStub().PutState(requestKey, adoptionRequestJSON)
	if err != nil {
		return fmt.Errorf("failed to put adoption request to world state: %v", err)
	}

	// Update pet status to pending
	pet.Status = "pending"
	pet.UpdatedAt = currentTime
	updatedPetJSON, err := json.Marshal(pet)
	if err != nil {
		return fmt.Errorf("failed to marshal updated pet: %v", err)
	}

	return ctx.GetStub().PutState(petKey, updatedPetJSON)
}


// UpdateAdoptionRequestStatus updates the status of an adoption request (Shelter only)
func (s *PetAdoptionContract) UpdateAdoptionRequestStatus(ctx contractapi.TransactionContextInterface, id, status, reviewerID, comments string) error {
	isShelter, err := s.IsCallerShelter(ctx)
	if err != nil {
		return fmt.Errorf("error checking caller role: %v", err)
	}
	if !isShelter {
		return fmt.Errorf("only shelter organization can update adoption request status")
	}

	if status != "approved" && status != "rejected" {
		return fmt.Errorf("status must be either \"approved\" or \"rejected\"")
	}

	requestKey := fmt.Sprintf("%s_%s", AdoptionRequestPrefix, id)
	requestJSON, err := ctx.GetStub().GetState(requestKey)
	if err != nil {
		return fmt.Errorf("failed to read adoption request from world state: %v", err)
	}
	if requestJSON == nil {
		return fmt.Errorf("adoption request with ID %s does not exist", id)
	}

	var adoptionRequest AdoptionRequest
	err = json.Unmarshal(requestJSON, &adoptionRequest)
	if err != nil {
		return fmt.Errorf("failed to unmarshal adoption request: %v", err)
	}

	if adoptionRequest.Status != "pending" {
		return fmt.Errorf("adoption request with ID %s is not pending (current status: %s)", id, adoptionRequest.Status)
	}

	currentTime := time.Now().Format(time.RFC3339)
	adoptionRequest.Status = status
	adoptionRequest.ReviewedBy = reviewerID
	adoptionRequest.ReviewedAt = currentTime
	adoptionRequest.Comments = comments
	adoptionRequest.UpdatedAt = currentTime

	updatedRequestJSON, err := json.Marshal(adoptionRequest)
	if err != nil {
		return fmt.Errorf("failed to marshal updated adoption request: %v", err)
	}

	err = ctx.GetStub().PutState(requestKey, updatedRequestJSON)
	if err != nil {
		return fmt.Errorf("failed to put updated adoption request to world state: %v", err)
	}

	// Update pet status and owner if approved
	petKey := fmt.Sprintf("%s_%s", PetPrefix, adoptionRequest.PetID)
	petJSON, err := ctx.GetStub().GetState(petKey)
	if err != nil {
		// Attempt to roll back request update? Log error for now.
		fmt.Printf("Error: Failed to read pet %s while updating request %s status. Request updated, pet not.\n", adoptionRequest.PetID, id)
		return fmt.Errorf("failed to read pet %s from world state: %v", adoptionRequest.PetID, err)
	}
	if petJSON == nil {
		fmt.Printf("Error: Pet %s associated with request %s not found. Request updated, pet not.\n", adoptionRequest.PetID, id)
		return fmt.Errorf("pet with ID %s does not exist", adoptionRequest.PetID)
	}

	var pet Pet
	err = json.Unmarshal(petJSON, &pet)
	if err != nil {
		fmt.Printf("Error: Failed to unmarshal pet %s while updating request %s status. Request updated, pet not.\n", adoptionRequest.PetID, id)
		return fmt.Errorf("failed to unmarshal pet %s: %v", adoptionRequest.PetID, err)
	}

	// Check if pet is still pending before updating
	if pet.Status != "pending" {
		fmt.Printf("Warning: Pet %s status was already %s when trying to process request %s. Request status updated, pet status not changed.\n", pet.ID, pet.Status, id)
		// Decide if this should be an error or just a warning
		// return fmt.Errorf("pet %s is not in pending state (status: %s)", pet.ID, pet.Status)
	} else {
		if status == "approved" {
			pet.Status = "adopted"
			pet.OwnerCID = adoptionRequest.AdopterInfo.CID // Assign owner CID
			if pet.OwnerCID == "" {
				// This should ideally not happen if CreateAdoptionRequest validates CID
				fmt.Printf("Warning: Adopter CID is empty for approved request %s. Pet %s owner not set.\n", id, pet.ID)
				// Potentially return an error here if CID is mandatory for adoption
				// return fmt.Errorf("cannot approve request %s: adopter CID is missing", id)
			}
		} else { // status == "rejected"
			pet.Status = "available"
			pet.OwnerCID = "" // Clear owner CID on rejection
		}
		pet.UpdatedAt = currentTime

		updatedPetJSON, err := json.Marshal(pet)
		if err != nil {
			// Attempt to roll back request update? Log error.
			fmt.Printf("Error: Failed to marshal updated pet %s. Request %s updated, pet not fully updated.\n", pet.ID, id)
			return fmt.Errorf("failed to marshal updated pet %s: %v", pet.ID, err)
		}

		err = ctx.GetStub().PutState(petKey, updatedPetJSON)
		if err != nil {
			// Attempt to roll back request update? Log error.
			fmt.Printf("Error: Failed to save updated pet %s to ledger. Request %s updated, pet not fully updated.\n", pet.ID, id)
			return fmt.Errorf("failed to put updated pet %s to world state: %v", pet.ID, err)
		}
	}

	return nil
}

// GetAdoptionRequest retrieves an adoption request by ID
func (s *PetAdoptionContract) GetAdoptionRequest(ctx contractapi.TransactionContextInterface, id string) (*AdoptionRequest, error) {
	requestKey := fmt.Sprintf("%s_%s", AdoptionRequestPrefix, id)
	requestJSON, err := ctx.GetStub().GetState(requestKey)
	if err != nil {
		return nil, fmt.Errorf("failed to read from world state: %v", err)
	}
	if requestJSON == nil {
		return nil, fmt.Errorf("adoption request with ID %s does not exist", id)
	}

	var adoptionRequest AdoptionRequest
	err = json.Unmarshal(requestJSON, &adoptionRequest)
	if err != nil {
		return nil, fmt.Errorf("failed to unmarshal adoption request: %v", err)
	}

	return &adoptionRequest, nil
}

func (s *PetAdoptionContract) GetAllAdoptionRequests(ctx contractapi.TransactionContextInterface) ([]*AdoptionRequest, error) {
	// Create a range query for all adoption requests
	resultsIterator, err := ctx.GetStub().GetStateByRange(AdoptionRequestPrefix+"_", AdoptionRequestPrefix+"_z")
	if err != nil {
		return nil, fmt.Errorf("failed to get state by range: %v", err)
	}
	defer resultsIterator.Close()

	var requests []*AdoptionRequest
	for resultsIterator.HasNext() {
		queryResponse, err := resultsIterator.Next()
		if err != nil {
			return nil, fmt.Errorf("failed to get next result: %v", err)
		}

		var request AdoptionRequest
		err = json.Unmarshal(queryResponse.Value, &request)
		if err != nil {
			return nil, fmt.Errorf("failed to unmarshal adoption request: %v", err)
		}

		requests = append(requests, &request)
	}

	return requests, nil
}

// DeleteAdoptionRequest deletes an adoption request by ID
func (s *PetAdoptionContract) DeleteAdoptionRequest(ctx contractapi.TransactionContextInterface, id string) error {
	// Get the adoption request
	requestKey := fmt.Sprintf("%s_%s", AdoptionRequestPrefix, id)
	requestJSON, err := ctx.GetStub().GetState(requestKey)
	if err != nil {
		return fmt.Errorf("failed to read from world state: %v", err)
	}
	if requestJSON == nil {
		return fmt.Errorf("adoption request with ID %s does not exist", id)
	}

	// Parse request
	var request AdoptionRequest
	err = json.Unmarshal(requestJSON, &request)
	if err != nil {
		return fmt.Errorf("failed to unmarshal adoption request: %v", err)
	}

	// If request is pending, update the associated pet's status back to available
	if request.Status == "pending" {
		petKey := fmt.Sprintf("%s_%s", PetPrefix, request.PetID)
		petJSON, err := ctx.GetStub().GetState(petKey)
		if err != nil {
			return fmt.Errorf("failed to read pet from world state: %v", err)
		}
		if petJSON != nil {
			var pet Pet
			err = json.Unmarshal(petJSON, &pet)
			if err != nil {
				return fmt.Errorf("failed to unmarshal pet: %v", err)
			}
			
			if pet.Status == "pending" {
				pet.Status = "available"
				pet.UpdatedAt = time.Now().Format(time.RFC3339)
				updatedPetJSON, err := json.Marshal(pet)
				if err != nil {
					return fmt.Errorf("failed to marshal updated pet: %v", err)
				}
				err = ctx.GetStub().PutState(petKey, updatedPetJSON)
				if err != nil {
					return fmt.Errorf("failed to update pet status: %v", err)
				}
			}
		}
	}

	// Delete the adoption request
	return ctx.GetStub().DelState(requestKey)
}
// GetAdoptionRequestsByAdopter retrieves all adoption requests submitted by a specific adopter CID using GetStateByRange
func (s *PetAdoptionContract) GetAdoptionRequestsByAdopter(ctx contractapi.TransactionContextInterface, adopterCID string) ([]*AdoptionRequest, error) {
	resultsIterator, err := ctx.GetStub().GetStateByRange("", "")
	if err != nil {
		return nil, fmt.Errorf("failed to get state by range: %v", err)
	}
	defer resultsIterator.Close()

	var requests []*AdoptionRequest
	for resultsIterator.HasNext() {
		queryResponse, err := resultsIterator.Next()
		if err != nil {
			return nil, fmt.Errorf("failed to iterate state: %v", err)
		}

		var request AdoptionRequest
		err = json.Unmarshal(queryResponse.Value, &request)
		if err != nil {
			fmt.Printf("Warning: failed to unmarshal request %s: %v\n", queryResponse.Key, err)
			continue
		}

		// Filter by docType and adopter CID
		if request.DocType == AdoptionRequestPrefix && request.AdopterInfo.CID == adopterCID {
			requests = append(requests, &request)
		}
	}

	return requests, nil
}


func main() {
	chaincode, err := contractapi.NewChaincode(&PetAdoptionContract{})
	if err != nil {
		fmt.Printf("Error creating pet adoption chaincode: %s", err.Error())
		return
	}

	if err := chaincode.Start(); err != nil {
		fmt.Printf("Error starting pet adoption chaincode: %s", err.Error())
	}
}