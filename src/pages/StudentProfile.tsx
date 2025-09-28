import React from 'react';
import { useParams } from 'react-router-dom';
import { User, Award, School, Calendar, Shield, Download } from 'lucide-react';

const StudentProfile = () => {
  const { sun } = useParams();

  const mockStudent = {
    sun: sun || 'JH2023001234',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@example.com',
    phone: '+91 9876543210',
    address: 'Ranchi, Jharkhand',
    registrationDate: '2023-06-15',
  };

  const mockCertificates = [
    {
      id: 'cert_001',
      courseName: 'Bachelor of Technology',
      instituteName: 'Ranchi University',
      grade: 'First Class',
      issueDate: '2023-05-15',
      hash: 'abc123def456...',
      verified: true,
    },
    {
      id: 'cert_002',
      courseName: 'Diploma in Computer Applications',
      instituteName: 'Jharkhand Polytechnic',
      grade: 'Distinction',
      issueDate: '2020-03-20',
      hash: 'def456ghi789...',
      verified: true,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Student Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <User className="h-10 w-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{mockStudent.name}</h1>
            <p className="text-blue-100">Student Unique Number: {mockStudent.sun}</p>
            <div className="flex items-center mt-2 space-x-4">
              <span className="flex items-center">
                <Shield className="h-4 w-4 mr-1" />
                Verified Profile
              </span>
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Registered: {new Date(mockStudent.registrationDate).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Student Information */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Student Information</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="text-gray-900">{mockStudent.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Phone</p>
                <p className="text-gray-900">{mockStudent.phone}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Address</p>
                <p className="text-gray-900">{mockStudent.address}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Verification Stats</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Certificates</span>
                <span className="font-bold text-blue-600">{mockCertificates.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Verifications</span>
                <span className="font-bold text-green-600">156</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Trust Score</span>
                <span className="font-bold text-purple-600">98%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certificates */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Academic Certificates</h2>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {mockCertificates.length} Certificates
              </span>
            </div>

            <div className="space-y-6">
              {mockCertificates.map((certificate) => (
                <div key={certificate.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Award className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{certificate.courseName}</h3>
                        <p className="text-gray-600 flex items-center">
                          <School className="h-4 w-4 mr-1" />
                          {certificate.instituteName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {certificate.verified && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Verified
                        </span>
                      )}
                      <button className="text-blue-600 hover:text-blue-800">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Grade/Class</p>
                      <p className="font-medium text-gray-900">{certificate.grade}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Issue Date</p>
                      <p className="font-medium text-gray-900">{certificate.issueDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Blockchain Hash</p>
                      <p className="font-mono text-xs text-gray-600">{certificate.hash}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center text-green-600">
                          <Shield className="h-4 w-4 mr-1" />
                          Blockchain Secured
                        </span>
                        <span className="text-gray-500 text-sm">Certificate ID: {certificate.id}</span>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;