import React, { useState } from 'react';
import { Award, User, GraduationCap, Calendar, Hash, Save, Send } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useBlockchain } from '../contexts/BlockchainContext';
import toast from 'react-hot-toast';
import QRCode from 'qrcode';

const IssueCertificate = () => {
  const { user } = useAuth();
  const { issueCertificate } = useBlockchain();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    studentSUN: '',
    studentName: '',
    courseName: '',
    grade: '',
    issueDate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'institute') {
      toast.error('Unauthorized access');
      return;
    }

    setIsLoading(true);
    try {
      // Generate QR code
      const qrData = `https://securecert.jharkhand.gov.in/verify/${formData.studentSUN}`;
      const qrCode = await QRCode.toDataURL(qrData);

      const certificateData = {
        ...formData,
        instituteName: user.role === 'institute' ? 'Sample University' : '',
        instituteId: user.instituteId || 'inst_001',
        qrCode,
        verificationCount: 0,
      };

      await issueCertificate(certificateData);
      toast.success('Certificate issued successfully!');
      
      // Reset form
      setFormData({
        studentSUN: '',
        studentName: '',
        courseName: '',
        grade: '',
        issueDate: '',
      });
    } catch (error) {
      toast.error('Failed to issue certificate');
    } finally {
      setIsLoading(false);
    }
  };

  const grades = [
    'First Class with Distinction',
    'First Class',
    'Second Class',
    'Pass',
  ];

  if (!user || user.role !== 'institute') {
    return (
      <div className="text-center py-12">
        <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-600">Only authorized institutions can issue certificates.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <Award className="h-16 w-16 text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Issue Certificate</h1>
        <p className="text-gray-600">Create a new blockchain-secured academic certificate</p>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-2" />
                Student Name
              </label>
              <input
                type="text"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter student's full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Hash className="h-4 w-4 inline mr-2" />
                Student Unique Number (SUN)
              </label>
              <input
                type="text"
                value={formData.studentSUN}
                onChange={(e) => setFormData({ ...formData, studentSUN: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="JH2024001234"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <GraduationCap className="h-4 w-4 inline mr-2" />
                Course/Program
              </label>
              <input
                type="text"
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Bachelor of Technology"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Award className="h-4 w-4 inline mr-2" />
                Grade/Class
              </label>
              <select
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select Grade</option>
                {grades.map((grade) => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-2" />
              Issue Date
            </label>
            <input
              type="date"
              value={formData.issueDate}
              onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Certificate Features</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Blockchain hash will be automatically generated</li>
              <li>• QR code will embed verification URL</li>
              <li>• Digital watermark will be applied</li>
              <li>• Tamper detection AI will analyze structure</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center"
            >
              <Send className="h-5 w-5 mr-2" />
              {isLoading ? 'Issuing Certificate...' : 'Issue Certificate'}
            </button>
            
            <button
              type="button"
              className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors flex items-center"
            >
              <Save className="h-5 w-5 mr-2" />
              Save Draft
            </button>
          </div>
        </form>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-2xl">
        <h3 className="font-semibold text-gray-900 mb-2">Security Notice</h3>
        <p className="text-gray-700 text-sm">
          All certificates issued through this platform are cryptographically secured and 
          permanently recorded on the blockchain. Once issued, certificates cannot be altered 
          or deleted, ensuring complete integrity and authenticity.
        </p>
      </div>
    </div>
  );
};

export default IssueCertificate;