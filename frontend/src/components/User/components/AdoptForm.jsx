import React, { useState } from 'react';
import { Upload, Heart, User, PawPrint, Home, Camera, Phone, Mail } from 'lucide-react';

function AdoptForm() {
  const [formData, setFormData] = useState({
    name: '',
    cid: '',
    address: '',
    contactPhone: '',
    email: '',
    reasonsForAdoption: '',
    petNumber: '',
    breed: '',
    type: '',
    age: '',
    shelter: '',
    medicalHistory: '',
    gender: '',
    agreeToTerms: false,
    file: null,
    housingType: 'house',
    hasYard: false,
    experience: ''
  });

  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [hoveredTopLeft, setHoveredTopLeft] = useState(false);
  const [hoveredBottomRight, setHoveredBottomRight] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.contactPhone.trim()) newErrors.contactPhone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, file });
      setFileName(file.name);
    }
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmissionSuccess(false);
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmissionSuccess(true);
      setFormData({
        name: '',
        cid: '',
        address: '',
        contactPhone: '',
        email: '',
        reasonsForAdoption: '',
        petNumber: '',
        breed: '',
        type: '',
        age: '',
        shelter: '',
        medicalHistory: '',
        gender: '',
        agreeToTerms: false,
        file: null,
        housingType: 'house',
        hasYard: false,
        experience: ''
      });
      setFileName('');
      setErrors({});
    }, 2000);
  };

  const inputClasses = "w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300 hover:shadow-md";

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
        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 animate-slide-in-left">
          <div className="bg-yellow-100/50 backdrop-blur-sm p-2 sm:p-3 rounded-xl">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600 animate-pulse" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Pet Adoption Application</h2>
        </div>

        <p className="text-gray-600 text-sm sm:text-base mb-8 sm:mb-12 animate-slide-in-right">
          Begin your journey to give a pet their forever home.
        </p>

        {submissionSuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl mb-6 animate-slide-in-left">
            <strong className="font-bold">Success!</strong>
            <span className="block sm:inline"> Your application has been submitted successfully.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Personal Information */}
          <div className="space-y-6 animate-slide-in-left">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <User className="w-5 h-5 text-yellow-600" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className={`${inputClasses} ${errors.name ? 'border-red-500' : ''}`}
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className={`${inputClasses} ${errors.email ? 'border-red-500' : ''}`}
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Contact Phone</label>
                <input
                  type="tel"
                  name="contactPhone"
                  className={`${inputClasses} ${errors.contactPhone ? 'border-red-500' : ''}`}
                  value={formData.contactPhone}
                  onChange={handleInputChange}
                  placeholder="Contact Phone"
                />
                {errors.contactPhone && <p className="text-red-500 text-sm">{errors.contactPhone}</p>}
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Home Address</label>
                <input
                  type="text"
                  name="address"
                  className={`${inputClasses} ${errors.address ? 'border-red-500' : ''}`}
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Home Address"
                />
                {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">CID (if applicable)</label>
                <input
                  type="text"
                  name="cid"
                  className={inputClasses}
                  value={formData.cid}
                  onChange={handleInputChange}
                  placeholder="CID (if applicable)"
                />
              </div>
            </div>
          </div>

          {/* Pet Information */}
          <div className="space-y-6 animate-slide-in-right">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <PawPrint className="w-5 h-5 text-yellow-600" />
              Pet Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Pet ID Number</label>
                <input
                  type="text"
                  name="petNumber"
                  className={inputClasses}
                  value={formData.petNumber}
                  onChange={handleInputChange}
                  placeholder="Pet ID Number"
                />
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Breed</label>
                <input
                  type="text"
                  name="breed"
                  className={inputClasses}
                  value={formData.breed}
                  onChange={handleInputChange}
                  placeholder="Breed"
                />
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Pet Type</label>
                <input
                  type="text"
                  name="type"
                  className={inputClasses}
                  value={formData.type}
                  onChange={handleInputChange}
                  placeholder="Pet Type"
                />
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Age</label>
                <input
                  type="text"
                  name="age"
                  className={inputClasses}
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="Age"
                />
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Shelter</label>
                <input
                  type="text"
                  name="shelter"
                  className={inputClasses}
                  value={formData.shelter}
                  onChange={handleInputChange}
                  placeholder="Shelter"
                />
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Medical History</label>
                <input
                  type="text"
                  name="medicalHistory"
                  className={inputClasses}
                  value={formData.medicalHistory}
                  onChange={handleInputChange}
                  placeholder="Medical History"
                />
              </div>
              <div className="relative space-y-2">
                <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Gender</label>
                <input
                  type="text"
                  name="gender"
                  className={inputClasses}
                  value={formData.gender}
                  onChange={handleInputChange}
                  placeholder="Gender"
                />
              </div>
            </div>
            <div className="relative space-y-2">
              <label className="block text-sm font-medium text-gray-700 transition-all duration-300">Why do you want to adopt this pet?</label>
              <textarea
                name="reasonsForAdoption"
                className={`${inputClasses} h-32 resize-none`}
                value={formData.reasonsForAdoption}
                onChange={handleInputChange}
                placeholder="Why do you want to adopt this pet?"
              />
            </div>
          </div>

          {/* Living Situation */}
          <div className="space-y-6 animate-slide-in-left">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Home className="w-5 h-5 text-yellow-600" />
              Living Situation
            </h3>
            <div className="space-y-4">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-4 transition-all duration-300">
                  Housing Type
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="housingType"
                      value="house"
                      checked={formData.housingType === 'house'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 transition-all duration-300 group-hover:scale-110"
                    />
                    <span className="text-base transition-all duration-300 group-hover:text-yellow-600">House</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="housingType"
                      value="apartment"
                      checked={formData.housingType === 'apartment'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 transition-all duration-300 group-hover:scale-110"
                    />
                    <span className="text-base transition-all duration-300 group-hover:text-yellow-600">Apartment</span>
                  </label>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  name="hasYard"
                  checked={formData.hasYard}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 rounded transition-all duration-300 group-hover:scale-110"
                />
                <span className="text-base transition-all duration-300 group-hover:text-yellow-600">Do you have a fenced yard?</span>
              </label>
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-6 animate-slide-in-right">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Camera className="w-5 h-5 text-yellow-600" />
              Additional Documents
            </h3>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-yellow-500 transition-all duration-300">
              <Upload className="mx-auto w-10 h-10 text-yellow-600 mb-4 animate-bounce" />
              <p className="text-gray-600 text-base mb-4 transition-all duration-300">
                {fileName || 'Upload any additional documents'}
              </p>
              <label className="inline-block cursor-pointer group">
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <span className="px-6 py-2 bg-yellow-100 text-gray-700 rounded-lg hover:bg-yellow-200 transition-all duration-300 group-hover:scale-105">
                  Choose File
                </span>
              </label>
            </div>
          </div>

          {/* Terms and Submit */}
          <div className="space-y-6 animate-slide-in-left">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleInputChange}
                className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 rounded transition-all duration-300 group-hover:scale-110"
              />
              <span className="text-base text-gray-700 transition-all duration-300 group-hover:text-yellow-600">
                I agree to the terms and conditions of the adoption process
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
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Application</span>
              )}
            </button>

            <div className="text-center text-gray-500 space-x-4 mt-6">
              <a href="#" className="text-sm hover:text-yellow-500 transition-all duration-300">
                Terms & Conditions
              </a>
              <a href="#" className="text-sm hover:text-yellow-500 transition-all duration-300">
                Privacy Policy
              </a>
            </div>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes slideInLeft {
          0% {
            opacity: 0;
            transform: translateX(-50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          0% {
            opacity: 0;
            transform: translateX(50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
          animation-delay: 0.3s;
        }

        .relative:focus-within label {
          color: #f97316;
          transform: translateY(-2px);
        }

        label {
          transition: all 0.3s ease;
        }

        label:hover {
          color: #f97316;
        }
      `}</style>
    </div>
  );
}

export default AdoptForm;