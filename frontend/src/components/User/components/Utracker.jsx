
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
  Loader2,
  MessageSquare // Added for comments
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Utracker() {
  // State for API data, loading, and errors
  const [apiApplications, setApiApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for UI interactions
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({
    key: 'createdAt',
    direction: 'desc',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  
  // State for Action Modal
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState(null); // 'approved' or 'rejected'
  const [actionTarget, setActionTarget] = useState(null); // The application being actioned
  const [rejectionComment, setRejectionComment] = useState(''); // Comment for rejection
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);
  const [actionError, setActionError] = useState(null);

  // Fetch data from API on component mount
  useEffect(() => {
    const fetchAdoptionRequests = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const token = sessionStorage.getItem('token');
        if (!token) {
          throw new Error('Authentication token not found. Please log in.');
        }

        const response = await fetch('http://localhost:3000/api/adoption-requests/all', {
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
          } catch (parseError) { /* Ignore */ }
          throw new Error(errorMsg);
        }

        const data = await response.json();
        setApiApplications(Array.isArray(data) ? data : []); 
      } catch (err) {
        console.error('Failed to fetch adoption requests:', err);
        setError(err.message || 'Failed to load adoption requests.');
        setApiApplications([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdoptionRequests();
  }, []);

  // Filter applications
  const filteredApplications = apiApplications.filter(app => {
    const adopterName = app.adopterInfo?.name || '';
    const petId = app.petId || '';
    const breed = app.petDetails?.breed || app.breed || '';
    const status = app.status || '';

    const matchesSearch = 
      adopterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      petId.includes(searchTerm) ||
      breed.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Sort applications
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];

    if (sortConfig.key === 'adopterName') {
        valA = a.adopterInfo?.name || '';
        valB = b.adopterInfo?.name || '';
    }
    if (sortConfig.key === 'createdAt' || sortConfig.key === 'updatedAt' || sortConfig.key === 'date') {
        valA = new Date(valA || 0);
        valB = new Date(valB || 0);
    }

    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-gradient-to-r from-green-50 to-green-100 text-green-800 border border-green-200';
      case 'rejected': return 'bg-gradient-to-r from-red-50 to-red-100 text-red-800 border border-red-200';
      default: return 'bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  // Calculate statistics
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

  // Handle opening the action modal
  const handleAction = (application, type) => {
    setActionTarget(application);
    setActionType(type);
    setRejectionComment(''); // Reset comment field
    setActionError(null); // Reset error
    setIsActionModalOpen(true);
  };

  // Handle confirming the action (Approve/Reject API call)
  const confirmAction = async () => {
    if (!actionTarget || !actionType) return;

    setIsSubmittingAction(true);
    setActionError(null);

    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found.');
      }

      const requestBody = {
        status: actionType,
        comments: actionType === 'rejected' ? rejectionComment : '',
      };

      const response = await fetch(`http://localhost:3000/api/adoption-requests/${actionTarget.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        let errorMsg = `Failed to update status. Status: ${response.status}`;
        try {
            const errorData = await response.json();
            errorMsg = errorData.error || errorData.message || errorMsg;
        } catch (parseError) { /* Ignore */ }
        throw new Error(errorMsg);
      }

      // Success! Update local state
      setApiApplications(prevApps => 
        prevApps.map(app => 
          app.id === actionTarget.id 
            ? { ...app, status: actionType, comments: requestBody.comments, reviewedAt: new Date().toISOString() } // Update relevant fields
            : app
        )
      );

      setIsActionModalOpen(false); // Close modal on success
      setActionTarget(null);
      setActionType(null);
      setRejectionComment('');

    } catch (err) {
      console.error('Failed to update request status:', err);
      setActionError(err.message || 'An unexpected error occurred.');
      // Keep modal open on error to show message
    } finally {
      setIsSubmittingAction(false);
    }
  };

  // Modal animation variants
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateX: 90 },
    visible: { opacity: 1, scale: 1, rotateX: 0, transition: { type: "spring", damping: 20, stiffness: 300, duration: 0.5 } },
    exit: { opacity: 0, scale: 0.8, rotateX: -90, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-full sm:max-w-7xl mx-auto">
        {/* Header */}
         <div className="mb-6 sm:mb-8">
          {/* ... header content ... */} 
           <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 rounded-2xl shadow-lg">
              <PawPrint className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 text-transparent bg-clip-text text-center sm:text-left">
              Track Applications
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base text-center sm:text-left max-w-full sm:max-w-2xl">
            Review, approve, and track adoption requests fetched from the system.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
           {/* ... stats cards ... */} 
            {/* Total */}
           <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                <div className="bg-blue-100 p-2 sm:p-3 rounded-lg">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div>
                    <p className="text-xs sm:text-sm text-gray-600">Total Applications</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900">{isLoading ? '-' : stats.total}</p>
                </div>
                </div>
            </div>
            {/* Pending */}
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
             {/* Approved */}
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
             {/* Rejected */}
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
           {/* ... filter/search inputs ... */} 
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                    type="text"
                    placeholder="Search by name, Pet ID..."
                    className="pl-10 pr-4 py-2 sm:py-3 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-shadow hover:shadow-md text-sm sm:text-base"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none w-full sm:w-auto">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                    <select
                    className="pl-10 pr-4 py-2 sm:py-3 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent appearance-none bg-white transition-shadow hover:shadow-md text-sm sm:text-base"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    </select>
                </div>
                </div>
            </div>
        </div>

        {/* Table Area */} 
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                <span className="ml-2 text-gray-600">Loading applications...</span>
              </div>
            ) : error ? (
              <div className="flex justify-center items-center h-64 text-red-600 bg-red-50 p-4 rounded-lg">
                <XCircle className="w-6 h-6 mr-2" />
                <span>Error: {error}</span>
              </div>
            ) : sortedApplications.length === 0 ? (
                 <div className="text-center py-16 text-gray-500">
                    <PawPrint className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    No applications found matching your criteria.
                </div>
            ) : (
              <>
                {/* Desktop Table */} 
                <table className="min-w-full divide-y divide-gray-200 hidden sm:table">
                  {/* ... table head ... */} 
                   <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-white">
                      {[
                        { key: 'id', label: 'Request ID' },
                        { key: 'adopterName', label: 'Adopter Name' },
                        { key: 'petId', label: 'Pet ID' },
                        { key: 'status', label: 'Status' },
                        { key: 'createdAt', label: 'Date Submitted' },
                      ].map((column) => (
                        <th
                          key={column.key}
                          className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => handleSort(column.key)}
                        >
                          <div className="flex items-center gap-2">
                            {column.label}
                            <ArrowUpDown className="w-4 h-4" />
                          </div>
                        </th>
                      ))}
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sortedApplications.map((application) => (
                      <tr key={application.id} className="hover:bg-orange-50/50 transition-colors group">
                        {/* ... table cells ... */} 
                         <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500 font-mono" title={application.id}>
                          {application.id.substring(0, 8)}...
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {application.adopterInfo?.name || 'N/A'}
                          </div>
                           <div className="text-xs text-gray-500">
                            {application.adopterInfo?.email || ''}
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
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
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0 translate-x-4">
                            <button
                              className="p-1.5 hover:bg-blue-100 rounded-lg transition-colors"
                              title="View Details"
                              onClick={() => handleViewDetails(application)}
                            >
                              <Eye className="w-4 h-4 text-blue-600" />
                            </button>
                            {application.status === 'pending' && (
                                <>
                                    <button
                                    className="p-1.5 hover:bg-green-100 rounded-lg transition-colors"
                                    title="Approve"
                                    onClick={() => handleAction(application, 'approved')}
                                    >
                                    <Check className="w-4 h-4 text-green-600" />
                                    </button>
                                    <button
                                    className="p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                                    title="Reject"
                                    onClick={() => handleAction(application, 'rejected')}
                                    >
                                    <X className="w-4 h-4 text-red-600" />
                                    </button>
                                </> 
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Mobile Cards */} 
                <div className="sm:hidden divide-y divide-gray-100 px-4 py-2">
                    {/* ... mobile card mapping ... */} 
                     {sortedApplications.map((application) => (
                        <div key={application.id} className="py-4 group">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-900">{application.adopterInfo?.name || 'N/A'}</span>
                                <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}
                                >
                                    {getStatusIcon(application.status)}
                                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 mb-1">Pet ID: {application.petId}</p>
                            <p className="text-xs text-gray-500 mb-2">Submitted: {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : 'N/A'}</p>
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    className="p-1.5 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                                    title="View Details"
                                    onClick={() => handleViewDetails(application)}
                                >
                                    <Eye className="w-4 h-4 text-blue-600" />
                                </button>
                                {application.status === 'pending' && (
                                    <>
                                        <button
                                            className="p-1.5 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                                            title="Approve"
                                            onClick={() => handleAction(application, 'approved')}
                                        >
                                            <Check className="w-4 h-4 text-green-600" />
                                        </button>
                                        <button
                                            className="p-1.5 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                                            title="Reject"
                                            onClick={() => handleAction(application, 'rejected')}
                                        >
                                            <X className="w-4 h-4 text-red-600" />
                                        </button>
                                    </>
                                )}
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
              className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {/* ... details modal content ... */} 
               <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Application Details</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                {/* ... application details ... */} 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><strong className="text-gray-600">Request ID:</strong> <span className="font-mono text-sm">{selectedApplication.id}</span></div>
                    <div><strong className="text-gray-600">Status:</strong> 
                        <span className={`ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedApplication.status)}`}>
                            {getStatusIcon(selectedApplication.status)} {selectedApplication.status}
                        </span>
                    </div>
                    <div><strong className="text-gray-600">Pet ID:</strong> {selectedApplication.petId}</div>
                    <div><strong className="text-gray-600">Submitted:</strong> {selectedApplication.createdAt ? new Date(selectedApplication.createdAt).toLocaleString() : 'N/A'}</div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                    <h3 className="font-semibold mb-2 text-gray-800">Adopter Information</h3>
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
                                    <a href={docUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate">
                                        {docUrl.split('/').pop() || `Document ${index + 1}`}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {selectedApplication.reviewedBy && (
                     <div className="pt-4 border-t border-gray-200">
                        <h3 className="font-semibold mb-2 text-gray-800">Review Information</h3>
                        <p><strong className="text-gray-600">Reviewed By:</strong> {selectedApplication.reviewedBy}</p>
                        <p><strong className="text-gray-600">Reviewed At:</strong> {selectedApplication.reviewedAt ? new Date(selectedApplication.reviewedAt).toLocaleString() : 'N/A'}</p>
                        <p><strong className="text-gray-600">Comments:</strong> {selectedApplication.comments || 'None'}</p>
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

      {/* Action Confirmation Modal - Updated */} 
      <AnimatePresence>
        {isActionModalOpen && actionTarget && (
          <motion.div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isSubmittingAction && setIsActionModalOpen(false)} // Prevent close during submit
          >
            <motion.div 
              className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 sm:p-8"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Confirm Action</h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to <span className={`font-semibold ${actionType === 'approved' ? 'text-green-600' : 'text-red-600'}`}>{actionType}</span> the adoption request for Pet ID <span className="font-medium">{actionTarget.petId}</span> from <span className="font-medium">{actionTarget.adopterInfo?.name || 'N/A'}</span>?
              </p>

              {/* Rejection Comment Field */} 
              {actionType === 'rejected' && (
                <div className="mb-6">
                  <label htmlFor="rejectionComment" className="block text-sm font-medium text-gray-700 mb-1">
                    Reason for Rejection (Optional)
                  </label>
                  <textarea
                    id="rejectionComment"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition shadow-sm"
                    placeholder="Enter comments here..."
                    value={rejectionComment}
                    onChange={(e) => setRejectionComment(e.target.value)}
                    disabled={isSubmittingAction}
                  />
                </div>
              )}

              {/* Action Error Message */} 
              {actionError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  <p><strong className="font-semibold">Error:</strong> {actionError}</p>
                </div>
              )}

              <div className="flex justify-end gap-4">
                <button 
                  onClick={() => setIsActionModalOpen(false)}
                  disabled={isSubmittingAction}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmAction}
                  disabled={isSubmittingAction}
                  className={`px-4 py-2 text-white rounded-lg transition-colors flex items-center justify-center min-w-[120px] ${actionType === 'approved' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'} disabled:opacity-50`}
                >
                  {isSubmittingAction ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm ${actionType === 'approved' ? 'Approval' : 'Rejection'}`
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default Utracker;

