import React, { useState } from 'react';
import { Upload, QrCode, Hash, CheckCircle, XCircle, AlertCircle, FileText, Search } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { AIService } from '../services/ai';
import { useBlockchain } from '../contexts/BlockchainContext';
import VerificationResult from '../components/verification/VerificationResult';
import QRScanner from '../components/verification/QRScanner';

const Verification = () => {
  const [verificationMethod, setVerificationMethod] = useState<'upload' | 'qr' | 'hash' | 'sun'>('upload');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [inputValue, setInputValue] = useState('');
  const { verifyCertificate, getCertificatesByStudent } = useBlockchain();

  const aiService = new AIService();

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    const file = acceptedFiles[0];
    setIsVerifying(true);
    toast.loading('Analyzing certificate...', { id: 'verify' });

    try {
      // Simulate AI tamper detection
      const tamperAnalysis = await aiService.analyzeCertificate(file);
      
      // Simulate blockchain verification
      const blockchainResult = await verifyCertificate(tamperAnalysis.extractedHash);
      
      const result = {
        isValid: tamperAnalysis.isAuthentic && blockchainResult.isValid,
        confidence: tamperAnalysis.confidence,
        tamperDetection: tamperAnalysis,
        blockchainVerification: blockchainResult,
        fileName: file.name,
        fileSize: file.size,
        verificationTime: new Date().toISOString(),
      };

      setVerificationResult(result);
      toast.success('Verification completed!', { id: 'verify' });
    } catch (error) {
      toast.error('Verification failed. Please try again.', { id: 'verify' });
    } finally {
      setIsVerifying(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
      'application/pdf': ['.pdf']
    },
    multiple: false
  });

  const handleHashVerification = async () => {
    if (!inputValue.trim()) {
      toast.error('Please enter a certificate hash');
      return;
    }

    setIsVerifying(true);
    try {
      const result = await verifyCertificate(inputValue.trim());
      setVerificationResult({
        isValid: result.isValid,
        blockchainVerification: result,
        verificationTime: new Date().toISOString(),
      });
      toast.success('Hash verification completed!');
    } catch (error) {
      toast.error('Hash verification failed');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSUNLookup = async () => {
    if (!inputValue.trim()) {
      toast.error('Please enter a Student Unique Number');
      return;
    }

    setIsVerifying(true);
    try {
      const certificates = await getCertificatesByStudent(inputValue.trim());
      setVerificationResult({
        isValid: certificates.length > 0,
        certificates,
        studentSUN: inputValue.trim(),
        verificationTime: new Date().toISOString(),
      });
      toast.success('SUN lookup completed!');
    } catch (error) {
      toast.error('SUN lookup failed');
    } finally {
      setIsVerifying(false);
    }
  };

  const methods = [
    { id: 'upload', label: 'Upload Certificate', icon: Upload },
    { id: 'qr', label: 'Scan QR Code', icon: QrCode },
    { id: 'hash', label: 'Enter Hash', icon: Hash },
    { id: 'sun', label: 'SUN Lookup', icon: Search },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Certificate Verification
        </h1>
        <p className="text-xl text-gray-600">
          Instantly verify academic credentials using AI and blockchain technology
        </p>
      </div>

      {/* Verification Method Selection */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Choose Verification Method
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {methods.map((method) => (
            <button
              key={method.id}
              onClick={() => setVerificationMethod(method.id as any)}
              className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all ${
                verificationMethod === method.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <method.icon className="h-8 w-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-center">{method.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Verification Interface */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {verificationMethod === 'upload' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Upload Certificate</h3>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
              }`}
            >
              <input {...getInputProps()} />
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              {isDragActive ? (
                <p className="text-lg text-blue-600">Drop the certificate here...</p>
              ) : (
                <div>
                  <p className="text-lg text-gray-600 mb-2">
                    Drag & drop a certificate, or click to select
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports PDF, JPG, PNG files up to 10MB
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {verificationMethod === 'qr' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Scan QR Code</h3>
            <QRScanner onScan={(data) => {
              setInputValue(data);
              handleHashVerification();
            }} />
          </div>
        )}

        {verificationMethod === 'hash' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Enter Certificate Hash</h3>
            <div className="flex gap-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter certificate hash (SHA-256)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleHashVerification}
                disabled={isVerifying}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                Verify
              </button>
            </div>
          </div>
        )}

        {verificationMethod === 'sun' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Student Unique Number Lookup</h3>
            <div className="flex gap-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter Student Unique Number (SUN)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSUNLookup}
                disabled={isVerifying}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                Lookup
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Loading State */}
      {isVerifying && (
        <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Verifying certificate...</p>
          <p className="text-sm text-gray-500">This may take a few moments</p>
        </div>
      )}

      {/* Verification Results */}
      {verificationResult && <VerificationResult result={verificationResult} />}
    </div>
  );
};

export default Verification;