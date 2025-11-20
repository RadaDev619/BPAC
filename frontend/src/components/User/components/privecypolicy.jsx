import React from 'react';
import { Shield, Heart, Stethoscope, UserCheck, Database, AlertCircle, ChevronLeft, PawPrint, Bone, Syringe, Baby, Clock } from 'lucide-react';

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-2 bg-white rounded-2xl shadow-lg mb-8">
            <PawPrint className="w-12 h-12 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent ml-4">
              Pet Care Privacy Policy
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Protecting your pets' information with the same care we provide to them
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 md:grid-cols-12">
          {/* Left Column - Main Content */}
          <div className="md:col-span-8 space-y-8">
            {/* Our Commitment Section */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <Heart className="w-10 h-10 text-red-400 mr-4" />
                <h2 className="text-3xl font-bold text-gray-800">Our Commitment to Pet Wellbeing</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Pet Care, we understand that your pets are family members. Our privacy policy is designed to protect both you and your pets' information while ensuring the highest standard of care.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <Stethoscope className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Medical Privacy</h3>
                  <p className="text-gray-600">Your pet's medical history is handled with strict confidentiality and used only for providing optimal care.</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <Baby className="w-8 h-8 text-green-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Personalized Care</h3>
                  <p className="text-gray-600">We collect information to provide tailored care plans that match your pet's unique needs and personality.</p>
                </div>
              </div>
            </div>

            {/* Information We Collect */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <Database className="w-10 h-10 text-purple-400 mr-4" />
                <h2 className="text-3xl font-bold text-gray-800">Pet Information We Collect</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Essential Information</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <Bone className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-600">Breed and age</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Syringe className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-600">Vaccination records</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-600">Medical history</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Care Preferences</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <Heart className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-600">Dietary requirements</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <PawPrint className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-600">Exercise routines</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-600">Special care instructions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Access */}
          <div className="md:col-span-4 space-y-6">
            {/* Data Protection Card */}
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-8 text-white shadow-xl">
              <Shield className="w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Data Protection</h3>
              <p className="text-white/90 mb-6">Your pet's information is protected by industry-leading security measures.</p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span>Encrypted storage</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span>Regular backups</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span>Access controls</span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Quick Access</h3>
              <div className="space-y-4">
                <a href="#" className="block p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center">
                    <UserCheck className="w-6 h-6 text-yellow-400 mr-3" />
                    <span className="text-gray-700">Update Preferences</span>
                  </div>
                </a>
                <a href="#" className="block p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center">
                    <AlertCircle className="w-6 h-6 text-yellow-400 mr-3" />
                    <span className="text-gray-700">Report Concern</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Need Help?</h3>
              <div className="space-y-4">
                <a href="mailto:privacy@petcare.bt" className="block text-yellow-400 hover:text-yellow-500">
                  privacy@petcare.bt
                </a>
                <a href="tel:+97517000000" className="block text-yellow-400 hover:text-yellow-500">
                  +975 17000000
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-12">
          <button 
            onClick={() => window.history.back()}
            className="inline-flex items-center px-8 py-4 bg-white text-gray-800 rounded-xl font-medium hover:bg-gray-50 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 shadow-lg"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back to Previous Page
          </button>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;