import React, { useState } from 'react';
import { PawPrint, Upload, MapPin, FileText, Info, Tag, Calendar, Image as ImageIcon, Hash, CheckSquare, Square, Building, User } from 'lucide-react';

// Helper function to get the authentication token (replace with your actual logic)
const getAuthToken = () => {
  // Example: return localStorage.getItem('authToken');
  return sessionStorage.getItem('token') || localStorage.getItem('token');
  console.warn("Auth Token retrieval not implemented. API calls might fail.");
  return null;
};

const PetCreationForm = () => {
  // State for basic fields
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    age: '',
    breed: '',
    type: 'Dog',
    gender: 'Male',
    location: '', // Pet's current location (e.g., kennel number)
    description: '',
    image: null,
  });

  // State for structured medical history
  const [medicalData, setMedicalData] = useState({
    vaccinated: false,
    dewormed: false,
    healthIssues: 'none',
  });

  // State for structured shelter info
  const [shelterData, setShelterData] = useState({
    id: '',
    name: '',
    location: '',
  });

  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState({ success: false, message: '', error: false });

  const validateForm = () => {
    const newErrors = {};
    // Basic fields validation
    if (!formData.id.trim()) newErrors.id = 'Pet ID is required';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age.trim()) newErrors.age = 'Age is required';
    else if (isNaN(formData.age) || Number(formData.age) < 0) newErrors.age = 'Age must be a non-negative number';
    if (!formData.breed.trim()) newErrors.breed = 'Breed is required';
    if (!formData.type) newErrors.type = 'Type is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.location.trim()) newErrors.location = 'Pet Location is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';

    // Medical history validation (optional, add if needed)
    if (!medicalData.healthIssues.trim()) newErrors.healthIssues = 'Health Issues description is required (use \'none\' if applicable)';

    // Shelter info validation
    if (!shelterData.id.trim()) newErrors.shelterId = 'Shelter ID is required';
    if (!shelterData.name.trim()) newErrors.shelterName = 'Shelter Name is required';
    if (!shelterData.location.trim()) newErrors.shelterLocation = 'Shelter Location is required';

    // Image validation (optional)
    // if (!formData.image) newErrors.image = 'Image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handler for basic form inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handler for medical history inputs
  const handleMedicalChange = (e) => {
    const { name, value, type, checked } = e.target;
    setMedicalData({ ...medicalData, [name]: type === 'checkbox' ? checked : value });
  };

  // Handler for shelter info inputs
  const handleShelterChange = (e) => {
    const { name, value } = e.target;
    setShelterData({ ...shelterData, [name]: value });
  };

  // Handler for file input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setFileName(file.name);
      const previewUrl = URL.createObjectURL(file);
      setCurrentImageUrl(previewUrl);
      if (errors.image) {
        setErrors({ ...errors, image: '' });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus({ success: false, message: '', error: false });
    if (!validateForm()) return;

    setIsSubmitting(true);
    const token = getAuthToken();
    
    // Construct JSON strings from structured data
    const medicalHistoryString = JSON.stringify(medicalData);
    const shelterInfoString = JSON.stringify(shelterData);

    const dataToSend = new FormData();

    // Append basic form data
    Object.keys(formData).forEach(key => {
      if (key !== 'image') {
        dataToSend.append(key, formData[key]);
      }
    });

    // Append constructed JSON strings
    dataToSend.append('medicalHistory', medicalHistoryString);
    dataToSend.append('shelterInfo', shelterInfoString);

    // Append image if selected
    if (formData.image) {
      dataToSend.append('image', formData.image);
    }

    const apiUrl = 'http://localhost:3000/api/pets';
    const method = 'POST';

    try {
      const response = await fetch(apiUrl, {
        method: method,
        body: dataToSend,
        headers: {
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
      });

      const responseData = await response.json();

      if (!response.ok) {
        const errorMsg = responseData.error || `HTTP error! Status: ${response.status} ${response.statusText}`;
        throw new Error(errorMsg);
      }

      // Success
      setSubmissionStatus({ success: true, message: `Pet created successfully! ID: ${responseData.id}`, error: false });
      // Reset form
      setFormData({
        id: '', name: '', age: '', breed: '', type: 'Dog', gender: 'Male', location: '',
        description: '', image: null,
      });
      setMedicalData({ vaccinated: false, dewormed: false, healthIssues: 'none' });
      setShelterData({ id: '', name: '', location: '' });
      setFileName('');
      setCurrentImageUrl('');
      setErrors({});
      console.log('API Result:', responseData);

    } catch (error) {
      console.error('Submission failed:', error);
      setSubmissionStatus({ success: false, message: `Submission failed: ${error.message}`, error: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="relative bg-white/90 backdrop-blur-md rounded-3xl shadow-lg overflow-hidden p-6 sm:p-8 md:p-12 border border-gray-200/50">
        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-blue-100/60 backdrop-blur-sm p-2 sm:p-3 rounded-xl">
            <PawPrint className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Add New Pet
          </h2>
        </div>

        {submissionStatus.message && (
          <div className={`border px-4 py-3 rounded-xl mb-6 ${submissionStatus.error ? 'bg-red-100 border-red-400 text-red-700' : 'bg-green-100 border-green-400 text-green-700'}`}>
            <strong className="font-bold">{submissionStatus.error ? 'Error!' : 'Success!'}</strong>
            <span className="block sm:inline"> {submissionStatus.message}</span>
          </div>
        )}

        <form encType="multipart/form-data" onSubmit={handleSubmit} className="space-y-8">

          {/* Section 1: Basic Pet Information */}
          <section className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              {/* Pet ID */}
              <div>
                <label htmlFor="pet-id" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Pet ID</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input id="pet-id" type="text" name="id" placeholder="PET001" value={formData.id} onChange={handleInputChange} required
                         className={`w-full pl-10 pr-3 py-2 rounded-lg border ${errors.id ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                </div>
                {errors.id && <p className="text-red-500 text-xs mt-1">{errors.id}</p>}
              </div>
              {/* Name */}
              <div>
                <label htmlFor="pet-name" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Name</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input id="pet-name" type="text" name="name" placeholder="Fluffy" value={formData.name} onChange={handleInputChange} required
                         className={`w-full pl-10 pr-3 py-2 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              {/* Age */}
              <div>
                <label htmlFor="pet-age" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Age (years)</label>
                 <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input id="pet-age" type="number" name="age" placeholder="2" value={formData.age} onChange={handleInputChange} required min="0"
                         className={`w-full pl-10 pr-3 py-2 rounded-lg border ${errors.age ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                </div>
                {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
              </div>
              {/* Breed */}
              <div>
                <label htmlFor="pet-breed" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Breed</label>
                 <div className="relative">
                  <PawPrint className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input id="pet-breed" type="text" name="breed" placeholder="Poodle" value={formData.breed} onChange={handleInputChange} required
                         className={`w-full pl-10 pr-3 py-2 rounded-lg border ${errors.breed ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                </div>
                {errors.breed && <p className="text-red-500 text-xs mt-1">{errors.breed}</p>}
              </div>
              {/* Type */}
              <div>
                <label htmlFor="pet-type" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Type</label>
                <select id="pet-type" name="type" value={formData.type} onChange={handleInputChange} required
                        className={`w-full px-3 py-2 rounded-lg border ${errors.type ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm bg-white appearance-none`}>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Other">Other</option>
                </select>
                {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
              </div>
              {/* Gender */}
              <div>
                <label htmlFor="pet-gender" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select id="pet-gender" name="gender" value={formData.gender} onChange={handleInputChange} required
                        className={`w-full px-3 py-2 rounded-lg border ${errors.gender ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm bg-white appearance-none`}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Unknown">Unknown</option>
                </select>
                {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
              </div>
              {/* Pet Location */}
              <div className="md:col-span-2">
                <label htmlFor="pet-location" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Pet Location (e.g., Kennel #)</label>
                 <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input id="pet-location" type="text" name="location" placeholder="Kennel A-03" value={formData.location} onChange={handleInputChange} required
                         className={`w-full pl-10 pr-3 py-2 rounded-lg border ${errors.location ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                </div>
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>
              {/* Description */} 
              <div className="md:col-span-2">
                <label htmlFor="pet-description" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea id="pet-description" name="description" rows={3} placeholder="Describe the pet's personality, needs, etc." value={formData.description} onChange={handleInputChange} required
                          className={`w-full px-3 py-2 rounded-lg border ${errors.description ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>
            </div>
          </section>

          {/* Section 2: Medical History */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4 flex items-center gap-2"><FileText className="w-4 h-4"/> Medical History</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 items-start">
              <div className="flex flex-col space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="vaccinated" checked={medicalData.vaccinated} onChange={handleMedicalChange}
                         className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Vaccinated</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="dewormed" checked={medicalData.dewormed} onChange={handleMedicalChange}
                         className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Dewormed</span>
                </label>
              </div>
              <div>
                <label htmlFor="health-issues" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Health Issues / Notes</label>
                <input id="health-issues" type="text" name="healthIssues" placeholder="e.g., none, slight limp" value={medicalData.healthIssues} onChange={handleMedicalChange}
                       className={`w-full px-3 py-2 rounded-lg border ${errors.healthIssues ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                {errors.healthIssues && <p className="text-red-500 text-xs mt-1">{errors.healthIssues}</p>}
              </div>
            </div>
          </section>

          {/* Section 3: Shelter Information */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4 flex items-center gap-2"><Building className="w-4 h-4"/> Shelter Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
              <div>
                <label htmlFor="shelter-id" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Shelter ID</label>
                <input id="shelter-id" type="text" name="id" placeholder="SHELTER01" value={shelterData.id} onChange={handleShelterChange} required
                       className={`w-full px-3 py-2 rounded-lg border ${errors.shelterId ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                {errors.shelterId && <p className="text-red-500 text-xs mt-1">{errors.shelterId}</p>}
              </div>
              <div>
                <label htmlFor="shelter-name" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Shelter Name</label>
                <input id="shelter-name" type="text" name="name" placeholder="Happy Paws Shelter" value={shelterData.name} onChange={handleShelterChange} required
                       className={`w-full px-3 py-2 rounded-lg border ${errors.shelterName ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                {errors.shelterName && <p className="text-red-500 text-xs mt-1">{errors.shelterName}</p>}
              </div>
              <div>
                <label htmlFor="shelter-location" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Shelter Location</label>
                <input id="shelter-location" type="text" name="location" placeholder="City, State" value={shelterData.location} onChange={handleShelterChange} required
                       className={`w-full px-3 py-2 rounded-lg border ${errors.shelterLocation ? 'border-red-500' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition hover:shadow-sm`} />
                {errors.shelterLocation && <p className="text-red-500 text-xs mt-1">{errors.shelterLocation}</p>}
              </div>
            </div>
          </section>

          {/* Section 4: Image Upload */} 
          <section className="space-y-4">
             <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4 flex items-center gap-2"><ImageIcon className="w-4 h-4"/> Pet Image</h3>
            <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-shrink-0 h-24 w-24 rounded-lg border border-gray-300 overflow-hidden bg-gray-100 flex items-center justify-center">
                {currentImageUrl ? (
                  <img src={currentImageUrl} alt="Pet Preview" className="h-full w-full object-cover" />
                ) : (
                  <ImageIcon className="h-12 w-12 text-gray-400" />
                )}
              </div>
              <div className="flex-grow">
                  <label className="cursor-pointer">
                    <span className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                      {currentImageUrl ? 'Change Image' : 'Upload Image'}
                    </span>
                    <input id="pet-image" type="file" name="image" className="hidden" onChange={handleFileChange} accept="image/*" />
                  </label>
                  {fileName && <span className="text-sm text-gray-500 ml-3 truncate block sm:inline-block mt-2 sm:mt-0">Selected: {fileName}</span>}
                  {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
              </div>
            </div>
          </section>

          {/* Submit Button */} 
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-blue-600 text-white py-3 px-6 rounded-lg text-base font-semibold hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating Pet...</span>
                </>
              ) : (
                <span>Add Pet</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PetCreationForm;

