
import React, { useState, useEffect } from 'react';
import { Stethoscope, CheckSquare, XSquare, FileText, Info, X, Loader2, AlertCircle, Save, ArrowLeft } from 'lucide-react';

// API endpoint for updating pet medical history
const UPDATE_PET_API_ENDPOINT = 'http://localhost:3000/api/pet/:id'; // Use the correct endpoint

function PetMedUpdate({ petData, onClose }) {
  // State for editable medical fields
  const [medicalFormData, setMedicalFormData] = useState({
    vaccinated: false,
    dewormed: false,
    healthIssues: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Initialize form state when petData changes
  useEffect(() => {
    if (petData && petData.medicalHistory) {
      setMedicalFormData({
        vaccinated: petData.medicalHistory.vaccinated || false,
        dewormed: petData.medicalHistory.dewormed || false,
        healthIssues: petData.medicalHistory.healthIssues || '',
      });
    } else if (petData) {
        setMedicalFormData({
            vaccinated: false,
            dewormed: false,
            healthIssues: '',
        });
    }
    setError(null);
    setSuccess(null);
  }, [petData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setMedicalFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!petData || !petData.id) {
      setError('Pet data is missing or invalid.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found.');
      }

      // Use the correct API endpoint
      const apiUrl = UPDATE_PET_API_ENDPOINT.replace(':id', petData.id);
      
      // Structure the body as required by the API: { medicalHistory: ... }
      const requestBody = {
        medicalHistory: medicalFormData
      };

      const response = await fetch(`http://localhost:3000/api/pet/${petData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody), // Send the structured body
      });

      if (!response.ok) {
        let errorMsg = `Failed to update medical history. Status: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMsg = errorData.error || errorData.message || errorMsg;
        } catch (parseError) { /* Ignore */ }
        throw new Error(errorMsg);
      }

      setSuccess('Medical history updated successfully!');
      // Consider updating petData locally or re-fetching if needed after update

    } catch (err) {
      console.error('Failed to update medical history:', err);
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!petData) {
    return <div>No pet selected.</div>;
  }

  const ReadOnlyField = ({ label, value }) => (
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="text-base text-gray-800 mt-1">{value || 'N/A'}</p>
    </div>
  );

  return (
    <div className="relative max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="relative bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden p-6 sm:p-8 md:p-12 border border-gray-200 z-10">
        
        <button 
            onClick={onClose} 
            className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center text-sm text-cyan-700 hover:text-cyan-900 transition-colors z-20 bg-white/50 rounded-full px-3 py-1 shadow-sm hover:shadow"
        >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to List
        </button>

        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 pt-8 sm:pt-4">
          <div className="bg-cyan-100/50 backdrop-blur-sm p-2 sm:p-3 rounded-xl">
            <Stethoscope className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Update Medical Record</h2>
        </div>

        <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-gray-500" /> Pet Details
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <ReadOnlyField label="Name" value={petData.name} />
                <ReadOnlyField label="Pet ID" value={petData.id} />
                <ReadOnlyField label="Breed" value={petData.breed} />
                <ReadOnlyField label="Age" value={petData.age} />
                <ReadOnlyField label="Gender" value={petData.gender} />
                <ReadOnlyField label="Status" value={petData.status} />
                <ReadOnlyField label="Location" value={petData.location || petData.shelterInfo?.location} />
                <ReadOnlyField label="Owner CID" value={petData.ownerCid} />
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-600" />
              Medical Information
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                    type="checkbox"
                    name="vaccinated"
                    checked={medicalFormData.vaccinated}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-cyan-600 focus:ring-cyan-500 rounded transition-all duration-300 group-hover:scale-110 border-gray-300"
                    disabled={isSubmitting}
                    />
                    <span className="text-base transition-all duration-300 group-hover:text-cyan-700">Vaccinated</span>
                    {medicalFormData.vaccinated ? <CheckSquare className="w-5 h-5 text-green-600"/> : <XSquare className="w-5 h-5 text-red-500"/>}
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                    type="checkbox"
                    name="dewormed"
                    checked={medicalFormData.dewormed}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-cyan-600 focus:ring-cyan-500 rounded transition-all duration-300 group-hover:scale-110 border-gray-300"
                    disabled={isSubmitting}
                    />
                    <span className="text-base transition-all duration-300 group-hover:text-cyan-700">Dewormed</span>
                     {medicalFormData.dewormed ? <CheckSquare className="w-5 h-5 text-green-600"/> : <XSquare className="w-5 h-5 text-red-500"/>}
                </label>
            </div>

            <div className="relative space-y-2">
              <label htmlFor="healthIssues" className="block text-sm font-medium text-gray-700 transition-all duration-300">Health Issues / Notes</label>
              <textarea
                id="healthIssues"
                name="healthIssues"
                rows="4"
                className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 hover:shadow-sm resize-vertical`}
                value={medicalFormData.healthIssues}
                onChange={handleInputChange}
                placeholder="Describe any health issues or add notes..."
                disabled={isSubmitting}
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              <AlertCircle className="w-5 h-5" /> 
              <span><strong>Error:</strong> {error}</span>
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
               <CheckSquare className="w-5 h-5" /> 
               <span>{success}</span>
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-gray-200">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" /> Save Medical Updates
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PetMedUpdate;

