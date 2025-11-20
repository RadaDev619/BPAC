import React, { useState } from 'react';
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
  Info as InfoIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ApplicationTracker() {
  const initialApplications = [
    {
      id: '1',
      adopterName: 'Jigme Dorji',
      petId: '120494',
      breed: 'Bulldog',
      status: 'pending',
      date: '2024-03-15',
      petDetails: {
        name: 'Bulley',
        age: '3 Years',
        gender: 'Male',
        medicalHistory: {
          vaccinated: true,
          dewormed: true,
          healthIssues: 'Mild breathing issues (common in Bulldogs)',
        },
        shelterLocation: 'Zeus Nakuli dog shelter, Thimphu',
        description: 'Bulley is a loving Bulldog who enjoys short walks and lots of cuddles.',
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400',
      },
    },
    {
      id: '2',
      adopterName: 'Sarah Johnson',
      petId: '120495',
      breed: 'Persian Cat',
      status: 'approved',
      date: '2024-03-14',
      petDetails: {
        name: 'Luna',
        age: '2 Years',
        gender: 'Female',
        medicalHistory: {
          vaccinated: true,
          dewormed: true,
          healthIssues: 'None',
        },
        shelterLocation: 'Paws & Whiskers Shelter, New York',
        description: 'Luna is a calm and elegant Persian Cat who loves to be pampered.',
        image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=400',
      },
    },
    {
      id: '3',
      adopterName: 'Mike Chen',
      petId: '120496',
      breed: 'Golden Retriever',
      status: 'rejected',
      date: '2024-03-13',
      petDetails: {
        name: 'Max',
        age: '4 Years',
        gender: 'Male',
        medicalHistory: {
          vaccinated: true,
          dewormed: true,
          healthIssues: 'Hip dysplasia (managed with medication)',
        },
        shelterLocation: 'Happy Tails Shelter, California',
        description: 'Max is an energetic Golden Retriever who loves playing fetch.',
        image: 'https://images.unsplash.com/photo-1591946614720-90a5879636e7?auto=format&fit=crop&q=80&w=400',
      },
    },
    {
      id: '4',
      adopterName: 'Emma Wilson',
      petId: '120497',
      breed: 'Siamese Cat',
      status: 'pending',
      date: '2024-03-12',
      petDetails: {
        name: 'Milo',
        age: '1 Year',
        gender: 'Male',
        medicalHistory: {
          vaccinated: true,
          dewormed: true,
          healthIssues: 'None',
        },
        shelterLocation: 'Furry Friends Shelter, London',
        description: 'Milo is a curious Siamese Cat with a playful personality.',
        image: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?auto=format&fit=crop&q=80&w=400',
      },
    },
  ];

  const [applications, setApplications] = useState(initialApplications);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({
    key: 'date',
    direction: 'desc',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [actionTarget, setActionTarget] = useState(null);

  // Filter applications based on search term and status
  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      app.adopterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.petId.includes(searchTerm) ||
      app.breed.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Sort applications
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: 
        sortConfig.key === key && sortConfig.direction === 'asc' 
          ? 'desc' 
          : 'asc',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-gradient-to-r from-green-50 to-green-100 text-green-800 border border-green-200';
      case 'rejected':
        return 'bg-gradient-to-r from-red-50 to-red-100 text-red-800 border border-red-200';
      default:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  // Calculate statistics
  const stats = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    approved: applications.filter(app => app.status === 'approved').length,
    rejected: applications.filter(app => app.status === 'rejected').length,
  };

  // Handle View Details
  const handleViewDetails = (application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  // Handle Approve/Reject Action
  const handleAction = (application, type) => {
    setActionTarget(application);
    setActionType(type);
    setIsActionModalOpen(true);
  };

  const confirmAction = () => {
    if (actionTarget) {
      setApplications(applications.map(app => 
        app.id === actionTarget.id ? { ...app, status: actionType } : app
      ));
    }
    setIsActionModalOpen(false);
    setActionTarget(null);
    setActionType(null);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-full sm:max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 rounded-2xl shadow-lg">
              <PawPrint className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 text-transparent bg-clip-text text-center sm:text-left">
              Track Applications
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base text-center sm:text-left max-w-full sm:max-w-2xl">
            Connecting loving adopters with pets in need – Review, approve, and track adoption requests with ease.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 sm:p-3 rounded-lg">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Total Applications</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-amber-100 p-2 sm:p-3 rounded-lg">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Pending</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.pending}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-green-100 p-2 sm:p-3 rounded-lg">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Approved</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.approved}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-red-100 p-2 sm:p-3 rounded-lg">
                <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Rejected</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.rejected}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search by name, ID, or breed..."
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

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 hidden sm:table">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-white">
                  {[
                    { key: 'id', label: 'Sl.no' },
                    { key: 'adopterName', label: 'Adopter name' },
                    { key: 'petId', label: 'Pet ID' },
                    { key: 'breed', label: 'Breed' },
                    { key: 'status', label: 'Status' },
                    { key: 'date', label: 'Date' },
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
                  <tr
                    key={application.id}
                    className="hover:bg-orange-50/50 transition-colors group"
                  >
                    <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                      {application.id}
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {application.adopterName}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                      {application.petId}
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                      {application.breed}
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          application.status
                        )}`}
                      >
                        {getStatusIcon(application.status)}
                        {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(application.date).toLocaleDateString()}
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
                        <button
                          className="p-1.5 hover:bg-green-100 rounded-lg transition-colors"
                          title="Approve"
                          onClick={() => handleAction(application, 'approved')}
                          disabled={application.status !== 'pending'}
                        >
                          <Check className={`w-4 h-4 ${application.status !== 'pending' ? 'text-gray-400' : 'text-green-600'}`} />
                        </button>
                        <button
                          className="p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                          title="Reject"
                          onClick={() => handleAction(application, 'rejected')}
                          disabled={application.status !== 'pending'}
                        >
                          <X className={`w-4 h-4 ${application.status !== 'pending' ? 'text-gray-400' : 'text-red-600'}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Card View */}
            <div className="sm:hidden divide-y divide-gray-200">
              {sortedApplications.map((application) => (
                <div key={application.id} className="p-4 hover:bg-orange-50/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{application.adopterName}</p>
                      <p className="text-xs text-gray-500">Pet ID: {application.petId}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        application.status
                      )}`}
                    >
                      {getStatusIcon(application.status)}
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-500">
                    <div>
                      <p><span className="font-medium">Breed:</span> {application.breed}</p>
                      <p><span className="font-medium">Date:</span> {new Date(application.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex justify-end items-center gap-2">
                      <button
                        className="p-1.5 hover:bg-blue-100 rounded-lg transition-colors"
                        title="View Details"
                        onClick={() => handleViewDetails(application)}
                      >
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        className="p-1.5 hover:bg-green-100 rounded-lg transition-colors"
                        title="Approve"
                        onClick={() => handleAction(application, 'approved')}
                        disabled={application.status !== 'pending'}
                      >
                        <Check className={`w-4 h-4 ${application.status !== 'pending' ? 'text-gray-400' : 'text-green-600'}`} />
                      </button>
                      <button
                        className="p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                        title="Reject"
                        onClick={() => handleAction(application, 'rejected')}
                        disabled={application.status !== 'pending'}
                      >
                        <X className={`w-4 h-4 ${application.status !== 'pending' ? 'text-gray-400' : 'text-red-600'}`} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Empty State */}
          {sortedApplications.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <PawPrint className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
              <p className="text-gray-500 text-sm sm:text-base">Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}
        </div>

        {/* Pet Details Modal */}
        <AnimatePresence>
          {isModalOpen && selectedApplication && (
            <motion.div 
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            >
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-lg sm:max-w-2xl m-4 relative overflow-hidden max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
              >
                <motion.div 
                  className="absolute top-0 left-0 w-full h-2 bg-amber-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Pet Details in Modal */}
                <div className="flex flex-col sm:grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {/* Image Section */}
                  <div className="p-2">
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 group">
                      <img
                        src={selectedApplication.petDetails.image}
                        alt={selectedApplication.petDetails.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* Pet Information Section */}
                  <div className="p-2">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
                      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 group">
                        {selectedApplication.petDetails.name}
                        <div className="h-1 w-0 group-hover:w-full bg-amber-500 transition-all duration-300" />
                      </h1>
                      <span
                        className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          selectedApplication.status
                        )}`}
                      >
                        {getStatusIcon(selectedApplication.status)}
                        {selectedApplication.status.charAt(0).toUpperCase() + selectedApplication.status.slice(1)}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {/* Adopter Information */}
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Adoption Application</h3>
                        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl space-y-1 text-xs sm:text-sm">
                          <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                            <Users className="w-4 h-4" />
                            <span>Applied by: {selectedApplication.adopterName}</span>
                          </div>
                          <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                            <InfoIcon className="w-4 h-4" />
                            <span>Application Date: {new Date(selectedApplication.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Basic Information */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
                        <div className="space-y-1 group">
                          <label className="text-xs sm:text-sm text-gray-500">Breed</label>
                          <p className="font-medium group-hover:text-amber-600 transition-colors">{selectedApplication.petDetails.breed}</p>
                        </div>
                        <div className="space-y-1 group">
                          <label className="text-xs sm:text-sm text-gray-500">Age</label>
                          <p className="font-medium group-hover:text-amber-600 transition-colors">{selectedApplication.petDetails.age}</p>
                        </div>
                        <div className="space-y-1 group">
                          <label className="text-xs sm:text-sm text-gray-500">Gender</label>
                          <p className="font-medium group-hover:text-amber-600 transition-colors">{selectedApplication.petDetails.gender}</p>
                        </div>
                      </div>

                      {/* Medical History */}
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Medical History</h3>
                        <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl space-y-1 text-xs sm:text-sm">
                          <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                            <InfoIcon className="w-4 h-4" />
                            <span>{selectedApplication.petDetails.medicalHistory.vaccinated ? 'Vaccinated' : 'Not Vaccinated'}</span>
                          </div>
                          <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                            <InfoIcon className="w-4 h-4" />
                            <span>{selectedApplication.petDetails.medicalHistory.dewormed ? 'Dewormed' : 'Not Dewormed'}</span>
                          </div>
                          {selectedApplication.petDetails.medicalHistory.healthIssues && (
                            <div className="flex items-center gap-2 text-amber-600 hover:translate-x-2 transition-transform duration-300">
                              <InfoIcon className="w-4 h-4" />
                              <span>{selectedApplication.petDetails.medicalHistory.healthIssues}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Shelter Location */}
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Shelter Location</h3>
                        <div className="flex items-center gap-2 text-gray-600 group hover:text-amber-600 transition-colors duration-300 text-xs sm:text-sm">
                          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
                          <span>{selectedApplication.petDetails.shelterLocation}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">About</h3>
                        <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
                          {selectedApplication.petDetails.description}
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-4 bg-amber-500 text-white py-2 px-4 rounded-lg w-full font-semibold text-sm sm:text-base"
                        onClick={() => setIsModalOpen(false)}
                      >
                        Close
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Confirmation Modal */}
        <AnimatePresence>
          {isActionModalOpen && (
            <motion.div 
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsActionModalOpen(false)}
            >
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-sm m-4 relative"
                onClick={e => e.stopPropagation()}
              >
                <motion.div 
                  className={`absolute top-0 left-0 w-full h-2 ${actionType === 'approved' ? 'bg-green-500' : 'bg-red-500'}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                />
                
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                  {actionType === 'approved' ? 'Approve Application' : 'Reject Application'}
                </h3>
                <p className="text-gray-600 mb-6 text-sm sm:text-base">
                  Are you sure you want to {actionType === 'approved' ? 'approve' : 'reject'} the application for {actionTarget?.petDetails.name} by {actionTarget?.adopterName}?
                </p>
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 py-2 rounded-lg font-semibold text-white text-sm sm:text-base ${actionType === 'approved' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}
                    onClick={confirmAction}
                  >
                    Yes, {actionType === 'approved' ? 'Approve' : 'Reject'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 rounded-lg font-semibold bg-gray-200 text-gray-800 hover:bg-gray-300 text-sm sm:text-base"
                    onClick={() => setIsActionModalOpen(false)}
                  >
                    Cancel
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ApplicationTracker;