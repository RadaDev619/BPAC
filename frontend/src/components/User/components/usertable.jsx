
import React, { useState, useEffect } from 'react';
import {
  Search,
  ArrowUpDown,
  Check,
  X,
  Clock,
  Filter,
  PawPrint,
  Eye,
  CheckCircle,
  XCircle,
  Users,
  MapPin,
  Info as InfoIcon,
  Loader2, // For loading state
  AlertCircle // For error state
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function UserTable({userId, refreshTrigger}) {
  // State for API data, loading, and errors
  const [apiApplications, setApiApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for UI interactions
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({
    key: 'createdAt', // Default sort by creation date
    direction: 'desc',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  // Removed action modal state as it's not relevant for user view

  console.log(userId)
  // Fetch data from API on component mount
  useEffect(() => {
    const fetchUserAdoptionRequests = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // --- Get User CID and Token --- 
        // Assuming CID and Token are stored in sessionStorage after login
        const token = sessionStorage.getItem('token');
        // const userCID = sessionStorage.getItem('userCID'); // Make sure this is stored upon login

        if (!token) {
          throw new Error('Authentication token not found. Please log in.');
        }
        // if (!userCID) {
        //   throw new Error('User CID not found. Please log in again.');
        // }

        const response = await fetch(`http://localhost:3000/api/adoption-requests/${userId}`, { // Use CID in URL
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          let errorMsg = `HTTP error! Status: ${response.status}`;
          try {
              const errorData = await response.json();
              errorMsg = errorData.error || errorData.message || errorMsg;
          } catch (parseError) { /* Ignore if response is not JSON */ }
          throw new Error(errorMsg);
        }

        const data = await response.json();
        // Ensure data is an array before setting state
        setApiApplications(Array.isArray(data) ? data : []); 
      } catch (err) {
        console.error('Failed to fetch user adoption requests:', err);
        setError(err.message || 'Failed to load your adoption requests.');
        setApiApplications([]); // Clear data on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserAdoptionRequests();
  }, [userId, refreshTrigger]); // Empty dependency array means this runs once on mount

  // Filter applications based on search term and status
  const filteredApplications = apiApplications.filter(app => {
    // Adjust filtering based on available fields in AdoptionRequest
    const petId = app.petId || '';
    const status = app.status || '';
    // Assuming pet details might not be directly in the request, adjust if they are
    // const breed = app.petDetails?.breed || ''; 

    const matchesSearch =
      petId.includes(searchTerm) ||
      status.toLowerCase().includes(searchTerm.toLowerCase());
      // Add more searchable fields if needed

    const matchesStatus = statusFilter === 'all' || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort applications
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];

    // Handle date sorting
    if (sortConfig.key === 'createdAt' || sortConfig.key === 'updatedAt' || sortConfig.key === 'date') {
        valA = new Date(valA || 0);
        valB = new Date(valB || 0);
    }
    // Add other specific sorting logic if needed (e.g., for nested fields)

    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction:
        prevConfig.key === key && prevConfig.direction === 'asc'
          ? 'desc'
          : 'asc',
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-gradient-to-r from-green-50 to-green-100 text-green-800 border border-green-200';
      case 'rejected':
        return 'bg-gradient-to-r from-red-50 to-red-100 text-red-800 border border-red-200';
      default: // pending
        return 'bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default: // pending
        return <Clock className="w-4 h-4" />;
    }
  };

  // Calculate statistics based on fetched data
  const stats = {
    total: apiApplications.length,
    pending: apiApplications.filter(app => app.status === 'pending').length,
    approved: apiApplications.filter(app => app.status === 'approved').length,
    rejected: apiApplications.filter(app => app.status === 'rejected').length,
  };

  // Handle View Details
  const handleViewDetails = (application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  // Modal animation variants
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateX: 90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 300,
        duration: 0.5
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      rotateX: -90,
      transition: { duration: 0.3 }
    }
  };


  // --- Start of JSX ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 sm:p-6 lg:p-8"> {/* Adjusted gradient */} 
      <div className="max-w-full sm:max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-2xl shadow-lg"> {/* Adjusted gradient */} 
              <PawPrint className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text text-center sm:text-left"> {/* Adjusted gradient */} 
              My Adoption Requests
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base text-center sm:text-left max-w-full sm:max-w-2xl">
            Track the status of your adoption applications.
          </p>
        </div>

        {/* Stats Cards - Adjusted for user view */} 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Total Applications Card */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 sm:p-3 rounded-lg">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Total Requests</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{isLoading ? '-' : stats.total}</p>
              </div>
            </div>
          </div>
          {/* Pending Card */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-amber-100 p-2 sm:p-3 rounded-lg">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Pending</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{isLoading ? '-' : stats.pending}</p>
              </div>
            </div>
          </div>
          {/* Approved Card */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-green-100 p-2 sm:p-3 rounded-lg">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Approved</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{isLoading ? '-' : stats.approved}</p>
              </div>
            </div>
          </div>
          {/* Rejected Card */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-red-100 p-2 sm:p-3 rounded-lg">
                <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Rejected</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{isLoading ? '-' : stats.rejected}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search by Pet ID or Status..."
                className="pl-10 pr-4 py-2 sm:py-3 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow hover:shadow-md text-sm sm:text-base" // Adjusted focus color
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {/* Status Filter Dropdown */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none w-full sm:w-auto">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <select
                  className="pl-10 pr-8 py-2 sm:py-3 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition-shadow hover:shadow-md text-sm sm:text-base cursor-pointer" // Adjusted focus color
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                   <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                <span className="ml-2 text-gray-600">Loading your requests...</span>
              </div>
            ) : error ? (
              <div className="flex flex-col justify-center items-center h-64 text-red-600 bg-red-50 p-4 rounded-lg">
                <AlertCircle className="w-12 h-12 mb-4" />
                <p className="font-semibold">Error Loading Requests</p>
                <p className="text-sm text-center">{error}</p>
              </div>
            ) : sortedApplications.length === 0 ? (
                 <div className="text-center py-16 text-gray-500">
                    <PawPrint className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    You haven't submitted any adoption requests yet, or none match the current filter.
                </div>
            ) : (
              <>
                {/* Desktop Table */}
                <table className="min-w-full divide-y divide-gray-200 hidden sm:table">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-white">
                      {/* Adjusted columns for user view */} 
                      {[
                        { key: 'id', label: 'Request ID' },
                        { key: 'petId', label: 'Pet ID' },
                        { key: 'status', label: 'Status' },
                        { key: 'createdAt', label: 'Date Submitted' },
                        { key: 'updatedAt', label: 'Last Updated' },
                      ].map((column) => (
                        <th
                          key={column.key}
                          scope="col"
                          className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => handleSort(column.key)}
                        >
                          <div className="flex items-center gap-2">
                            {column.label}
                            {sortConfig.key === column.key ? (
                              <ArrowUpDown className={`w-4 h-4 ${sortConfig.direction === 'asc' ? 'transform rotate-180' : ''}`} />
                            ) : (
                              <ArrowUpDown className="w-4 h-4 text-gray-300" />
                            )}
                          </div>
                        </th>
                      ))}
                      <th scope="col" className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sortedApplications.map((application) => (
                      <tr
                        key={application.id}
                        className="hover:bg-blue-50/50 transition-colors group" // Adjusted hover color
                      >
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500 font-mono" title={application.id}>
                          {application.id.substring(0, 8)}...
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-900">
                          {application.petId}
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}
                          >
                            {getStatusIcon(application.status)}
                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                          {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                          {application.updatedAt ? new Date(application.updatedAt).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              className="p-1.5 hover:bg-blue-100 rounded-lg transition-colors"
                              title="View Details"
                              onClick={() => handleViewDetails(application)}
                            >
                              <Eye className="w-4 h-4 text-blue-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Mobile Cards */} 
                <div className="sm:hidden divide-y divide-gray-100 px-4 py-2">
                    {sortedApplications.map((application) => (
                        <div key={application.id} className="py-4 group">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-900">Pet ID: {application.petId}</span>
                                <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}
                                >
                                    {getStatusIcon(application.status)}
                                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 mb-1">Request ID: {application.id.substring(0, 8)}...</p>
                            <p className="text-xs text-gray-500 mb-2">Submitted: {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : 'N/A'}</p>
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    className="p-1.5 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                                    title="View Details"
                                    onClick={() => handleViewDetails(application)}
                                >
                                    <Eye className="w-4 h-4 text-blue-600" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Details Modal */} 
      <AnimatePresence>
        {isModalOpen && selectedApplication && (
          <motion.div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Request Details</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><strong className="text-gray-600">Request ID:</strong> <span className="font-mono text-sm">{selectedApplication.id}</span></div>
                    <div><strong className="text-gray-600">Status:</strong> 
                        <span className={`ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedApplication.status)}`}>
                            {getStatusIcon(selectedApplication.status)} {selectedApplication.status}
                        </span>
                    </div>
                    <div><strong className="text-gray-600">Pet ID:</strong> {selectedApplication.petId}</div>
                    <div><strong className="text-gray-600">Submitted:</strong> {selectedApplication.createdAt ? new Date(selectedApplication.createdAt).toLocaleString() : 'N/A'}</div>
                    <div><strong className="text-gray-600">Last Updated:</strong> {selectedApplication.updatedAt ? new Date(selectedApplication.updatedAt).toLocaleString() : 'N/A'}</div>
                </div>
                
                {/* Display Adopter Info (already available in request) */} 
                <div className="pt-4 border-t border-gray-200">
                    <h3 className="font-semibold mb-2 text-gray-800">Your Information</h3>
                    <p><strong className="text-gray-600">Name:</strong> {selectedApplication.adopterInfo?.name || 'N/A'}</p>
                    <p><strong className="text-gray-600">Email:</strong> {selectedApplication.adopterInfo?.email || 'N/A'}</p>
                    <p><strong className="text-gray-600">Phone:</strong> {selectedApplication.adopterInfo?.contactPhone || 'N/A'}</p>
                    <p><strong className="text-gray-600">Address:</strong> {selectedApplication.adopterInfo?.address || 'N/A'}</p>
                    <p><strong className="text-gray-600">CID:</strong> {selectedApplication.adopterInfo?.cid || 'N/A'}</p>
                </div>

                <div className="pt-4 border-t border-gray-200">
                    <h3 className="font-semibold mb-2 text-gray-800">Reason for Adoption</h3>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedApplication.reasonsForAdoption || 'No reason provided.'}</p>
                </div>

                {selectedApplication.documents && selectedApplication.documents.length > 0 && (
                    <div className="pt-4 border-t border-gray-200">
                        <h3 className="font-semibold mb-2 text-gray-800">Uploaded Documents</h3>
                        <ul className="list-disc list-inside space-y-1">
                            {selectedApplication.documents.map((docUrl, index) => (
                                <li key={index}>
                                    {/* Assuming docUrl is just the filename/path stored, adjust if it's a full URL */} 
                                    <span className="text-gray-700 truncate">
                                        {docUrl.split('/').pop() || `Document ${index + 1}`}
                                    </span>
                                    {/* Add download link if applicable */} 
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Display Review Info if available */} 
                {(selectedApplication.reviewedBy || selectedApplication.comments) && (
                     <div className="pt-4 border-t border-gray-200">
                        <h3 className="font-semibold mb-2 text-gray-800">Review Information</h3>
                        {selectedApplication.reviewedBy && <p><strong className="text-gray-600">Reviewed By:</strong> {selectedApplication.reviewedBy}</p>}
                        {selectedApplication.reviewedAt && <p><strong className="text-gray-600">Reviewed At:</strong> {new Date(selectedApplication.reviewedAt).toLocaleString()}</p>}
                        {selectedApplication.comments && <p><strong className="text-gray-600">Comments:</strong> {selectedApplication.comments}</p>}
                    </div>
                )}

              </div>
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Export with the original name if needed for existing imports
export default UserTable; 

