
import React, { useState, useEffect } from 'react';
import { Upload, Heart, User, PawPrint, Camera, X, FileText } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const UserAdoptReqForm = ({ pet, onClose, userId, onSuccess}) => {
  const [formData, setFormData] = useState({
    name: '',
    cid: userId,
    address: '',
    contactPhone: '',
    email: '',
    requestId: '',
    reasonsForAdoption: '',
    documents: [],
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);
  const [hoveredTopLeft, setHoveredTopLeft] = useState(false);
  const [hoveredBottomRight, setHoveredBottomRight] = useState(false);

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      requestId: "REQ" + uuidv4()
    }));
  }, [pet]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.requestId.trim()) newErrors.requestId = 'Request ID is required';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.contactPhone.trim()) newErrors.contactPhone = 'Phone number is required';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
        setErrors(prev => ({ ...prev, documents: 'You can upload a maximum of 5 documents.' }));
        setFormData(prev => ({ ...prev, documents: [] }));
        e.target.value = null;
    } else {
        setFormData((prev) => ({ ...prev, documents: files }));
        if (errors.documents) {
            setErrors((prev) => ({ ...prev, documents: '' }));
        }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionError(null);
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmissionSuccess(false);

    // Retrieve auth token (adjust based on where you store it)
    const token = sessionStorage.getItem('token'); 
    if (!token) {
        setSubmissionError('Authentication error: You must be logged in.');
        setIsSubmitting(false);
        return;
    }

    // Construct adopterInfo object
    const adopterInfo = {
        name: formData.name,
        cid: formData.cid,
        address: formData.address,
        contactPhone: formData.contactPhone,
        email: formData.email,
    };

    // Create FormData object
    const apiFormData = new FormData();
    apiFormData.append('id', formData.requestId);
    apiFormData.append('petId', pet.id); // Assuming pet object has an id
    apiFormData.append('adopterInfo', JSON.stringify(adopterInfo));
    apiFormData.append('reasonsForAdoption', formData.reasonsForAdoption);

    // Append documents
    formData.documents.forEach((file) => {
      apiFormData.append('documents', file, file.name);
    });

    try {
      const response = await fetch('http://localhost:3000/api/adoption-requests', {
        method: 'POST',
        headers: {
          // Content-Type is automatically set by the browser for FormData
          'Authorization': `Bearer ${token}`,
        },
        body: apiFormData,
      });

      if (!response.ok) {
        // Try to parse error message from backend
        let errorMsg = `HTTP error! Status: ${response.status}`;
        try {
            const errorData = await response.json();
            errorMsg = errorData.error || errorData.message || errorMsg;
        } catch (parseError) {
            // Ignore if response is not JSON
        }
        throw new Error(errorMsg);
      }

      const result = await response.json();
      console.log('API Response:', result);
      setSubmissionSuccess(true);
      // Optionally reset form or call onClose here
      onSuccess(); // Call a success callback if provided
      onClose(); 

    } catch (error) {
      console.error('Failed to submit adoption request:', error);
      setSubmissionError(`Submission failed: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300 hover:shadow-md";

  if (!pet) {
      return <div className="text-center p-8">No pet selected for adoption. Please select a pet first.</div>; 
  }

  return (
    <div className="relative max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Decorative Elements */}
      <div
        className={`absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 rounded-full -ml-12 sm:-ml-24 -mt-12 sm:-mt-24 transition-transform duration-500 ${
          hoveredTopLeft ? 'scale-110' : 'scale-100'
        } bg-yellow-300 opacity-20 shadow-lg`}
        onMouseEnter={() => setHoveredTopLeft(true)}
        onMouseLeave={() => setHoveredTopLeft(false)}
      />
      <div
        className={`absolute bottom-0 right-0 w-32 h-32 sm:w-48 sm:h-48 rounded-full -mr-12 sm:-mr-24 -mb-12 sm:-mb-24 transition-transform duration-500 ${
          hoveredBottomRight ? 'scale-110' : 'scale-100'
        } bg-orange-300 opacity-20 shadow-lg`}
        onMouseEnter={() => setHoveredBottomRight(true)}
        onMouseLeave={() => setHoveredBottomRight(false)}
      />

      <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden p-6 sm:p-8 md:p-12 border border-white/50 z-10">
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors z-20 p-2 rounded-full hover:bg-gray-200"
            aria-label="Close adoption form"
        >
            <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 animate-slide-in-left">
          <div className="bg-yellow-100/50 backdrop-blur-sm p-2 sm:p-3 rounded-xl">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600 animate-pulse" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Adoption Request for {pet.name || 'Pet'}</h2>
        </div>

        <p className="text-gray-600 text-sm sm:text-base mb-8 sm:mb-12 animate-slide-in-right">
          Complete the form below to adopt {pet.name || 'this pet'}. Request ID: {formData.requestId}
        </p>

        {/* Submission Status Messages */} 
        {submissionSuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl mb-6 animate-slide-in-left">
            <strong className="font-bold">Success!</strong>
            <span className="block sm:inline"> Your application (ID: {formData.requestId}) for {pet.name || 'the pet'} has been submitted.</span>
            <button onClick={onClose} className="ml-4 underline font-semibold">Close Form</button> 
          </div>
        )}
        {submissionError && (
             <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6 animate-slide-in-left">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {submissionError}</span>
            </div>
        )}

        {/* Hide form after successful submission */} 
        {!submissionSuccess && (
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* Request ID (Read-only, generated) */} 
            <div className="space-y-2 animate-slide-in-left">
                <label htmlFor="requestId" className="block text-sm font-medium text-gray-700">Request ID</label>
                <input
                    id="requestId"
                    type="text"
                    name="requestId"
                    value={formData.requestId}
                    readOnly // Make it read-only as it's generated
                    className={`${inputClasses} bg-gray-100 cursor-not-allowed`}
                />
                 {errors.requestId && <p className="text-red-500 text-sm">{errors.requestId}</p>}
            </div>

            {/* Personal Information Section */}
            <div className="space-y-6 animate-slide-in-left">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <User className="w-5 h-5 text-yellow-600" />
                Your Information (Adopter)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Name Input */}
                 <div className="relative space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`${inputClasses} ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Your full name"
                    required
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                </div>
                {/* CID Input */}
                {/* <div className="relative space-y-2">
                    <label htmlFor="cid" className="block text-sm font-medium text-gray-700">CID (Optional)</label>
                    <input
                    id="cid"
                    type="text"
                    name="cid"
                    value={formData.cid}
                    onChange={handleInputChange}
                    className={inputClasses}
                    placeholder="Your Citizenship ID"
                    />
                </div> */}
                 <div className="relative space-y-2">
                  <label hymlFor="cid" className="block text-sm font-medium text-gray-700">CID</label>
                  <input id="cid" name="cid" type="text" value={userId || 'N/A'} readOnly className={`${inputClasses} bg-gray-100 cursor-not-allowed`} />
                </div>
                {/* Address Input */}
                <div className="relative space-y-2 md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">Full Address</label>
                    <input
                    id="address"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`${inputClasses} ${errors.address ? 'border-red-500' : ''}`}
                    placeholder="Street, City, State, Zip Code"
                    required
                    />
                    {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
                </div>
                {/* Contact Phone Input */}
                <div className="relative space-y-2">
                    <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700">Contact Phone</label>
                    <input
                    id="contactPhone"
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    className={`${inputClasses} ${errors.contactPhone ? 'border-red-500' : ''}`}
                    placeholder="Your phone number"
                    required
                    />
                    {errors.contactPhone && <p className="text-red-500 text-sm">{errors.contactPhone}</p>}
                </div>
                {/* Email Input */}
                <div className="relative space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`${inputClasses} ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="Your email address"
                    required
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Pet Information Section (Read-only) */}
            <div className="space-y-6 animate-slide-in-right">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <PawPrint className="w-5 h-5 text-yellow-600" />
                Pet Information (Adopting: {pet.name || 'N/A'})
              </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Pet ID Number</label>
                  <input type="text" value={pet.id || 'N/A'} readOnly className={`${inputClasses} bg-gray-100 cursor-not-allowed`} />
                </div>
                <div className="relative space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Breed</label>
                  <input type="text" value={pet.breed || 'N/A'} readOnly className={`${inputClasses} bg-gray-100 cursor-not-allowed`} />
                </div>
                <div className="relative space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Location (Shelter)</label>
                  <input type="text" value={pet.location || 'N/A'} readOnly className={`${inputClasses} bg-gray-100 cursor-not-allowed`} />
                </div>
                <div className="relative space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Age</label>
                  <input type="text" value={pet.age || 'N/A'} readOnly className={`${inputClasses} bg-gray-100 cursor-not-allowed`} />
                </div>
                <div className="relative space-y-2 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Medical Summary</label>
                  <textarea
                    value={`Vaccinated: ${pet.medicalHistory?.vaccinated ? 'Yes' : 'No/N/A'}\nDewormed: ${pet.medicalHistory?.dewormed ? 'Yes' : 'No/N/A'}\nIssues: ${pet.medicalHistory?.healthIssues || 'None listed'}`}
                    readOnly
                    className={`${inputClasses} bg-gray-100 cursor-not-allowed h-24 resize-none`}
                  />
                </div>
                <div className="relative space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Gender</label>
                  <input type="text" value={pet.gender || 'N/A'} readOnly className={`${inputClasses} bg-gray-100 cursor-not-allowed`} />
                </div>
              </div>

              {/* Reasons for Adoption */} 
              <div className="relative space-y-2">
                <label htmlFor="reasonsForAdoption" className="block text-sm font-medium text-gray-700">Reasons for Adoption</label>
                <textarea
                  id="reasonsForAdoption"
                  name="reasonsForAdoption"
                  value={formData.reasonsForAdoption}
                  onChange={handleInputChange}
                  className={`${inputClasses} h-32 resize-none ${errors.reasonsForAdoption ? 'border-red-500' : ''}`}
                  placeholder={`Tell us why you'd like to adopt ${pet.name || 'this pet'}...`}
                />
                 {errors.reasonsForAdoption && <p className="text-red-500 text-sm">{errors.reasonsForAdoption}</p>}
              </div>
            </div>

            {/* File Upload Section - Updated for Multiple Files */}
            <div className="space-y-6 animate-slide-in-right">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <Camera className="w-5 h-5 text-yellow-600" />
                Upload Documents (Optional, Max 5)
              </h3>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-yellow-500 transition-all duration-300">
                <Upload className="mx-auto w-10 h-10 text-yellow-600 mb-4 animate-bounce" />
                <label className="cursor-pointer group">
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    multiple // Allow multiple file selection
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" // Specify acceptable file types
                  />
                  <span className="px-6 py-2 bg-yellow-100 text-gray-700 rounded-lg hover:bg-yellow-200 transition-all duration-300 group-hover:scale-105">
                    Select Files
                  </span>
                </label>
                {/* Display selected file names */} 
                {formData.documents.length > 0 && (
                    <div className="mt-4 text-left text-sm text-gray-600 space-y-1">
                        <p className="font-medium">Selected files ({formData.documents.length}):</p>
                        <ul className="list-disc list-inside">
                            {formData.documents.map((file, index) => (
                                <li key={index} className="truncate flex items-center gap-2">
                                    <FileText size={14} /> 
                                    {file.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                 {errors.documents && <p className="text-red-500 text-sm mt-2">{errors.documents}</p>}
              </div>
            </div>

            {/* Terms and Submit Section */}
            <div className="space-y-6 animate-slide-in-left">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 rounded transition-all duration-300 group-hover:scale-110"
                  required
                />
                <span className="text-base text-gray-700 transition-all duration-300 group-hover:text-yellow-600">
                  I agree to the terms and conditions of the adoption process.
                </span>
              </label>
              {errors.agreeToTerms && <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-yellow-500 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-yellow-600 transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
                }`}
              >
                {isSubmitting ? (
                  <>
                     <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit Application for {pet.name || 'Pet'}</span>
                )}
              </button>

               <div className="text-center text-gray-500 space-x-4 mt-6">
                <a href="#" className="text-sm hover:text-yellow-500 transition-all duration-300">Terms & Conditions</a>
                <a href="#" className="text-sm hover:text-yellow-500 transition-all duration-300">Privacy Policy</a>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UserAdoptReqForm;

