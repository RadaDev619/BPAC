import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Filter, Edit2, Save, Heart, Clock, Check, X, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Color scheme matching the UI
const COLORS = ['#F5A623', '#4ECDC4', '#D4E4D2'];
const GRID_COLOR = '#E5E7EB';
const AXIS_COLOR = '#6B7280';
const BACKGROUND_COLOR = '#FFF9E5';
const ACCENT_COLOR = '#F5A623';

// Helper function to calculate pie data from monthly data for a given year
const calculatePieData = (monthlyData, year) => {
  const dataForYear = monthlyData[year] || [];
  const totalAdopted = dataForYear.reduce((sum, item) => sum + item.adopted, 0);
  const totalAvailable = dataForYear.reduce((sum, item) => sum + item.available, 0);
  const totalRequests = dataForYear.reduce((sum, item) => sum + item.requests, 0);

  return [
    { name: 'Adopted', value: totalAdopted },
    { name: 'Available', value: totalAvailable },
    { name: 'Requests', value: totalRequests },
  ];
};

const initialData = {
  totalAdopted: 250,
  growth: 5,
  yearlyData: [
    { year: '2022', adopted: 8, available: 20, requests: 2 },
    { year: '2023', adopted: 3, available: 15, requests: 9 },
    { year: '2024', adopted: 5, available: 3, requests: 6 },
  ],
  monthlyData: {
    '2022': Array.from({ length: 12 }, (_, i) => ({
      month: new Date(0, i).toLocaleString('default', { month: 'short' }),
      adopted: Math.floor(Math.random() * 100),
      available: Math.floor(Math.random() * 100),
      requests: Math.floor(Math.random() * 100),
    })),
    '2023': Array.from({ length: 12 }, (_, i) => ({
      month: new Date(0, i).toLocaleString('default', { month: 'short' }),
      adopted: Math.floor(Math.random() * 100),
      available: Math.floor(Math.random() * 100),
      requests: Math.floor(Math.random() * 100),
    })),
    '2024': Array.from({ length: 12 }, (_, i) => ({
      month: new Date(0, i).toLocaleString('default', { month: 'short' }),
      adopted: Math.floor(Math.random() * 100),
      available: Math.floor(Math.random() * 100),
      requests: Math.floor(Math.random() * 100),
    })),
  },
  pieData: {
    '2022': calculatePieData({
      '2022': Array.from({ length: 12 }, (_, i) => ({
        month: new Date(0, i).toLocaleString('default', { month: 'short' }),
        adopted: Math.floor(Math.random() * 100),
        available: Math.floor(Math.random() * 100),
        requests: Math.floor(Math.random() * 100),
      })),
    }, '2022'),
    '2023': calculatePieData({
      '2023': Array.from({ length: 12 }, (_, i) => ({
        month: new Date(0, i).toLocaleString('default', { month: 'short' }),
        adopted: Math.floor(Math.random() * 100),
        available: Math.floor(Math.random() * 100),
        requests: Math.floor(Math.random() * 100),
      })),
    }, '2023'),
    '2024': calculatePieData({
      '2024': Array.from({ length: 12 }, (_, i) => ({
        month: new Date(0, i).toLocaleString('default', { month: 'short' }),
        adopted: Math.floor(Math.random() * 100),
        available: Math.floor(Math.random() * 100),
        requests: Math.floor(Math.random() * 100),
      })),
    }, '2024'),
  }
};

const StatCard = ({ title, value, editValue, onChange, isEditing, label, labelColor, icon: Icon }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="bg-white p-6 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
  >
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      <div className={`p-2 rounded-full ${labelColor} bg-opacity-20`}>
        <Icon size={20} className={labelColor.replace('bg-', 'text-')} />
      </div>
    </div>
    <div className="flex items-baseline gap-2">
      <AnimatePresence mode="wait">
        {isEditing ? (
          <motion.input
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            type="number"
            value={editValue}
            onChange={onChange}
            className="text-3xl font-bold text-gray-900 bg-gray-50 rounded-lg px-3 py-1 w-32 focus:outline-none focus:ring-2 focus:ring-orange-200"
          />
        ) : (
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-3xl font-bold text-gray-900"
          >
            {value}
          </motion.span>
        )}
      </AnimatePresence>
      <span className={`text-sm font-medium ${labelColor.replace('bg-', 'text-')}`}>{label}</span>
    </div>
  </motion.div>
);

const EditableCell = ({ value, onChange, isEditing, isYear }) => (
  <AnimatePresence mode="wait">
    {isEditing ? (
      <motion.input
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        type={isYear ? "text" : "number"}
        value={value}
        onChange={(e) => onChange(isYear ? e.target.value : parseInt(e.target.value) || 0)}
        className="w-20 px-2 py-1 text-sm text-gray-800 bg-gray-50 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-200"
      />
    ) : (
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="text-sm text-gray-600"
      >
        {value}
      </motion.span>
    )}
  </AnimatePresence>
);

const Statistics = () => {
  const [timeFilter, setTimeFilter] = useState('This year');
  const [data, setData] = useState(initialData);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedYear, setSelectedYear] = useState('2024'); // Default to the latest year
  const [newYear, setNewYear] = useState('');
  const [editedData, setEditedData] = useState({
    totalAdopted: initialData.totalAdopted,
    available: 180,
    pending: 45,
    monthlyData: { ...initialData.monthlyData },
    yearlyData: [...initialData.yearlyData],
    pieData: { ...initialData.pieData }
  });

  const handleSave = () => {
    setData({
      ...editedData,
      growth: Math.round(((editedData.totalAdopted - data.totalAdopted) / data.totalAdopted) * 100) || 5
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData({
      totalAdopted: data.totalAdopted,
      available: 180,
      pending: 45,
      monthlyData: { ...data.monthlyData },
      yearlyData: [...data.yearlyData],
      pieData: { ...data.pieData }
    });
    setIsEditing(false);
  };

  const handleMonthlyChange = (index, field, value) => {
    const newMonthly = [...editedData.monthlyData[selectedYear]];
    newMonthly[index][field] = value;
    setEditedData(prev => ({
      ...prev,
      monthlyData: {
        ...prev.monthlyData,
        [selectedYear]: newMonthly
      },
      pieData: {
        ...prev.pieData,
        [selectedYear]: calculatePieData({ [selectedYear]: newMonthly }, selectedYear)
      }
    }));
  };

  const handleYearlyChange = (index, field, value) => {
    const newYearly = [...editedData.yearlyData];
    newYearly[index][field] = value;
    setEditedData(prev => ({ ...prev, yearlyData: newYearly }));
  };

  const handlePieChange = (index, value) => {
    const newPie = [...editedData.pieData[selectedYear]];
    newPie[index].value = value;
    setEditedData(prev => ({
      ...prev,
      pieData: {
        ...prev.pieData,
        [selectedYear]: newPie
      }
    }));
  };

  const handleAddYear = () => {
    if (!newYear || editedData.yearlyData.some(item => item.year === newYear)) {
      alert('Please enter a unique year.');
      return;
    }

    const newYearData = {
      year: newYear,
      adopted: 0,
      available: 0,
      requests: 0
    };

    const newMonthlyDataForYear = Array.from({ length: 12 }, (_, i) => ({
      month: new Date(0, i).toLocaleString('default', { month: 'short' }),
      adopted: 0,
      available: 0,
      requests: 0,
    }));

    const newPieDataForYear = calculatePieData({ [newYear]: newMonthlyDataForYear }, newYear);

    setEditedData(prev => ({
      ...prev,
      yearlyData: [...prev.yearlyData, newYearData],
      monthlyData: {
        ...prev.monthlyData,
        [newYear]: newMonthlyDataForYear
      },
      pieData: {
        ...prev.pieData,
        [newYear]: newPieDataForYear
      }
    }));

    setNewYear('');
    setSelectedYear(newYear); // Set the newly added year as the selected year
  };

  return (
    <div className="min-h-screen bg-[#FFF9E5] px-4 sm:px-8 md:px-16 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-gray-600 text-lg">Monitor and manage your pet adoption statistics</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full shadow-md transition-all duration-300 w-full sm:w-auto ${
                isEditing ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-[#F5A623] hover:bg-[#e69520] text-white'
              }`}
            >
              {isEditing ? <Check size={18} /> : <Edit2 size={18} />}
              <span>{isEditing ? 'Save' : 'Edit'}</span>
            </motion.button>
            {isEditing && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCancel}
                className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md transition-all duration-300 w-full sm:w-auto"
              >
                <X size={18} />
                <span>Cancel</span>
              </motion.button>
            )}
            <div className="relative">
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="appearance-none w-full sm:w-40 pl-4 pr-8 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-gray-700 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 text-sm"
              >
                <option>This year</option>
                <option>Last year</option>
                <option>All time</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <StatCard
            title="Total Adoptions"
            value={data.totalAdopted}
            editValue={editedData.totalAdopted}
            onChange={(e) => setEditedData(prev => ({ ...prev, totalAdopted: parseInt(e.target.value) || 0 }))}
            isEditing={isEditing}
            label={`+${data.growth}%`}
            labelColor="bg-[#F5A623]"
            icon={Heart}
          />
          <StatCard
            title="Available Pets"
            value={editedData.available}
            editValue={editedData.available}
            onChange={(e) => setEditedData(prev => ({ ...prev, available: parseInt(e.target.value) || 0 }))}
            isEditing={isEditing}
            label="Active"
            labelColor="bg-[#4ECDC4]"
            icon={Heart}
          />
          <StatCard
            title="Pending Requests"
            value={editedData.pending}
            editValue={editedData.pending}
            onChange={(e) => setEditedData(prev => ({ ...prev, pending: parseInt(e.target.value) || 0 }))}
            isEditing={isEditing}
            label="In Process"
            labelColor="bg-[#D4E4D2]"
            icon={Clock}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Adoption Trends</h3>
              <div className="relative">
                <select 
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="appearance-none w-32 pl-4 pr-8 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-gray-700 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 text-sm"
                >
                  {(isEditing ? editedData.yearlyData : data.yearlyData).map(item => (
                    <option key={item.year} value={item.year}>{item.year}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={isEditing ? editedData.monthlyData[selectedYear] : data.monthlyData[selectedYear]}>
                  <CartesianGrid stroke={GRID_COLOR} strokeDasharray="5 5" opacity={0.3} />
                  <XAxis dataKey="month" stroke={AXIS_COLOR} tick={{ fill: AXIS_COLOR, fontSize: 12 }} />
                  <YAxis stroke={AXIS_COLOR} tick={{ fill: AXIS_COLOR, fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff',
                      borderRadius: '8px',
                      border: `1px solid ${GRID_COLOR}`,
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                    labelStyle={{ color: AXIS_COLOR }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '10px' }} />
                  <Line 
                    type="monotone" 
                    dataKey="adopted" 
                    stroke={COLORS[0]} 
                    strokeWidth={3} 
                    dot={{ r: 4, stroke: COLORS[0], strokeWidth: 2, fill: '#fff' }} 
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="available" 
                    stroke={COLORS[1]} 
                    strokeWidth={3} 
                    dot={{ r: 4, stroke: COLORS[1], strokeWidth: 2, fill: '#fff' }} 
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="requests" 
                    stroke={COLORS[2]} 
                    strokeWidth={3} 
                    dot={{ r: 4, stroke: COLORS[2], strokeWidth: 2, fill: '#fff' }} 
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Distribution by Type</h3>
              <div className="relative">
                <select 
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="appearance-none w-32 pl-4 pr-8 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-gray-700 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 text-sm"
                >
                  {(isEditing ? editedData.yearlyData : data.yearlyData).map(item => (
                    <option key={item.year} value={item.year}>{item.year}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={isEditing ? editedData.pieData[selectedYear] : data.pieData[selectedYear]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    labelLine={{ stroke: AXIS_COLOR }}
                  >
                    {editedData.pieData[selectedYear].map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                        stroke={COLORS[index % COLORS.length]} 
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff',
                      borderRadius: '8px',
                      border: `1px solid ${GRID_COLOR}`
                    }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {isEditing && (
              <div className="grid grid-cols-3 gap-4 mt-4">
                {editedData.pieData[selectedYear].map((item, index) => (
                  <div key={item.name} className="flex flex-col items-center">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <EditableCell
                      value={item.value}
                      onChange={(value) => handlePieChange(index, value)}
                      isEditing={true}
                    />
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 mb-12"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Yearly Distribution</h3>
            {isEditing && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  placeholder="Add Year (e.g., 2025)"
                  className="px-3 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddYear}
                  className="flex items-center gap-2 px-4 py-2 bg-[#F5A623] hover:bg-[#e69520] text-white rounded-full shadow-md transition-all duration-300"
                >
                  <Plus size={16} />
                  <span>Add Year</span>
                </motion.button>
              </div>
            )}
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={isEditing ? editedData.yearlyData : data.yearlyData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid stroke={GRID_COLOR} strokeDasharray="5 5" opacity={0.3} />
                <XAxis dataKey="year" stroke={AXIS_COLOR} tick={{ fill: AXIS_COLOR, fontSize: 12 }} />
                <YAxis stroke={AXIS_COLOR} tick={{ fill: AXIS_COLOR, fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: `1px solid ${GRID_COLOR}`
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: '10px' }} />
                <Bar 
                  dataKey="adopted" 
                  fill={COLORS[0]} 
                  barSize={40} 
                  radius={[8, 8, 0, 0]} 
                />
                <Bar 
                  dataKey="available" 
                  fill={COLORS[1]} 
                  barSize={40} 
                  radius={[8, 8, 0, 0]} 
                />
                <Bar 
                  dataKey="requests" 
                  fill={COLORS[2]} 
                  barSize={40} 
                  radius={[8, 8, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Year</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Adopted</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Available</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Requests</th>
                </tr>
              </thead>
              <tbody>
                {(isEditing ? editedData.yearlyData : data.yearlyData).map((item, index) => (
                  <tr key={item.year}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={item.year}
                        onChange={(value) => handleYearlyChange(index, 'year', value)}
                        isEditing={isEditing}
                        isYear={true}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={item.adopted}
                        onChange={(value) => handleYearlyChange(index, 'adopted', value)}
                        isEditing={isEditing}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={item.available}
                        onChange={(value) => handleYearlyChange(index, 'available', value)}
                        isEditing={isEditing}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={item.requests}
                        onChange={(value) => handleYearlyChange(index, 'requests', value)}
                        isEditing={isEditing}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Monthly Statistics</h3>
            <div className="relative">
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="appearance-none w-32 pl-4 pr-8 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-gray-700 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 text-sm"
              >
                {(isEditing ? editedData.yearlyData : data.yearlyData).map(item => (
                  <option key={item.year} value={item.year}>{item.year}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Month</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Adopted</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Available</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Requests</th>
                </tr>
              </thead>
              <tbody>
                {(isEditing ? editedData.monthlyData[selectedYear] : data.monthlyData[selectedYear]).map((month, index) => (
                  <tr key={month.month}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{month.month}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={month.adopted}
                        onChange={(value) => handleMonthlyChange(index, 'adopted', value)}
                        isEditing={isEditing}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={month.available}
                        onChange={(value) => handleMonthlyChange(index, 'available', value)}
                        isEditing={isEditing}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <EditableCell
                        value={month.requests}
                        onChange={(value) => handleMonthlyChange(index, 'requests', value)}
                        isEditing={isEditing}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Statistics;