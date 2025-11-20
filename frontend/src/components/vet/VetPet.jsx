
import React, { useState, useEffect } from 'react';
import { Search, ArrowUpDown, Loader2, AlertCircle, Eye } from 'lucide-react';

// Assume API endpoint for fetching all pets
const ALL_PETS_API_ENDPOINT = 'http://localhost:3000/api/allpets'; // Replace with your actual endpoint

function VetPetTable({ onPetSelect }) { // Renamed component and prop
  const [pets, setPets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  useEffect(() => {
    const fetchAllPets = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const token = sessionStorage.getItem('token'); // Assuming token is needed
        if (!token) {
          // Handle missing token if required by your API
          // throw new Error('Authentication token not found.');
        }

        const response = await fetch(ALL_PETS_API_ENDPOINT, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // Include Authorization header if needed
            ...(token && { 'Authorization': `Bearer ${token}` }),
          },
        });

        if (!response.ok) {
          let errorMsg = `HTTP error! Status: ${response.status}`;
          try {
            const errorData = await response.json();
            errorMsg = errorData.error || errorData.message || errorMsg;
          } catch (parseError) { /* Ignore */ }
          throw new Error(errorMsg);
        }

        const data = await response.json();
        // Ensure data is an array and map it to a consistent structure if needed
        setPets(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error fetching pets:', err);
        setError(err.message || 'Failed to load pet data.');
        setPets([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllPets();
  }, []);

  // Filtering logic
  const filteredPets = pets.filter(pet => {
    const searchTermLower = searchTerm.toLowerCase();
    return (
      pet.name?.toLowerCase().includes(searchTermLower) ||
      pet.id?.toLowerCase().includes(searchTermLower) ||
      pet.breed?.toLowerCase().includes(searchTermLower) ||
      pet.status?.toLowerCase().includes(searchTermLower) ||
      pet.ownerCid?.toLowerCase().includes(searchTermLower)
    );
  });

  // Sorting logic
  const sortedPets = [...filteredPets].sort((a, b) => {
    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];

    // Basic type handling for sorting
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();

    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'adopted': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'available': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Veterinary Pet Records</h1>
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by Name, ID, Breed, Status, Owner CID..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table Area */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="w-8 h-8 text-cyan-600 animate-spin" />
                <span className="ml-3 text-gray-600">Loading Pet Records...</span>
              </div>
            ) : error ? (
              <div className="flex flex-col justify-center items-center h-64 text-red-600 bg-red-50 p-4 rounded-lg">
                <AlertCircle className="w-12 h-12 mb-4" />
                <p className="font-semibold">Error Loading Pet Records</p>
                <p className="text-sm text-center">{error}</p>
              </div>
            ) : sortedPets.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                No pets found matching your criteria.
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {[
                      { key: 'name', label: 'Name' },
                      { key: 'id', label: 'Pet ID' },
                      { key: 'breed', label: 'Breed' },
                      { key: 'age', label: 'Age' },
                      { key: 'gender', label: 'Gender' },
                      { key: 'status', label: 'Status' },
                      { key: 'ownerCid', label: 'Owner CID' },
                    ].map((column) => (
                      <th
                        key={column.key}
                        scope="col"
                        className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => handleSort(column.key)}
                      >
                        <div className="flex items-center gap-1">
                          {column.label}
                          {sortConfig.key === column.key ? (
                            <ArrowUpDown className={`w-3 h-3 ${sortConfig.direction === 'asc' ? 'transform rotate-180' : ''}`} />
                          ) : (
                            <ArrowUpDown className="w-3 h-3 text-gray-300" />
                          )}
                        </div>
                      </th>
                    ))}
                    <th scope="col" className="px-4 sm:px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sortedPets.map((pet) => (
                    <tr
                      key={pet.id}
                      className="hover:bg-cyan-50/50 transition-colors group cursor-pointer"
                      onClick={() => onPetSelect(pet)} // Call prop on row click
                    >
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pet.name || 'N/A'}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">{pet.id || 'N/A'}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pet.breed || 'N/A'}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pet.age || 'N/A'}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pet.gender || 'N/A'}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(pet.status)}`}>
                          {pet.status || 'Unknown'}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">{pet.ownerCid || 'None'}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                        {/* Action button (e.g., view details) could be added here if needed */}
                        {/* For now, the entire row click handles selection */}
                        <button 
                          className="text-cyan-600 hover:text-cyan-800 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center w-full"
                          title="Select Pet for Medical Update"
                        >
                           <Eye className="w-4 h-4 mr-1"/> Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VetPetTable;

