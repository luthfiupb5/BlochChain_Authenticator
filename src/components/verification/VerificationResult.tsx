import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Shield, Clock, FileText, Hash } from 'lucide-react';

interface VerificationResultProps {
  result: any;
}

const VerificationResult: React.FC<VerificationResultProps> = ({ result }) => {
  const getStatusIcon = () => {
    if (result.isValid) {
      return <CheckCircle className="h-8 w-8 text-green-500" />;
    } else {
      return <XCircle className="h-8 w-8 text-red-500" />;
    }
  };

  const getStatusColor = () => {
    if (result.isValid) {
      return 'bg-green-50 border-green-200';
    } else {
      return 'bg-red-50 border-red-200';
    }
  };

  return (
    <div className={`rounded-2xl p-6 border-2 shadow-sm ${getStatusColor()}`}>
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {getStatusIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {result.isValid ? 'Certificate Verified' : 'Verification Failed'}
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>{new Date(result.verificationTime).toLocaleString()}</span>
            </div>
          </div>

          {/* Certificate Details */}
          {result.certificates && (
            <div className="space-y-4 mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Student Certificates</h3>
              <div className="grid gap-4">
                {result.certificates.map((cert: any, index: number) => (
                  <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Course</p>
                        <p className="font-medium text-gray-900">{cert.courseName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Institution</p>
                        <p className="font-medium text-gray-900">{cert.instituteName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Grade</p>
                        <p className="font-medium text-gray-900">{cert.grade}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Issue Date</p>
                        <p className="font-medium text-gray-900">{cert.issueDate}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Verification Details */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* AI Analysis */}
            {result.tamperDetection && (
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-3">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">AI Tamper Detection</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Authenticity</span>
                    <span className={`font-medium ${result.tamperDetection.isAuthentic ? 'text-green-600' : 'text-red-600'}`}>
                      {result.tamperDetection.isAuthentic ? 'Authentic' : 'Suspicious'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confidence</span>
                    <span className="font-medium">{result.tamperDetection.confidence}%</span>
                  </div>
                  {result.tamperDetection.anomalies.length > 0 && (
                    <div className="mt-3">
                      <p className="text-gray-600 text-sm mb-2">Detected Issues:</p>
                      <ul className="text-sm space-y-1">
                        {result.tamperDetection.anomalies.map((anomaly: string, index: number) => (
                          <li key={index} className="flex items-center space-x-2">
                            <AlertCircle className="h-4 w-4 text-orange-500" />
                            <span className="text-gray-700">{anomaly}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Blockchain Verification */}
            {result.blockchainVerification && (
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-3">
                  <Hash className="h-5 w-5 text-purple-600" />
                  <h3 className="font-semibold text-gray-900">Blockchain Verification</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className={`font-medium ${result.blockchainVerification.isValid ? 'text-green-600' : 'text-red-600'}`}>
                      {result.blockchainVerification.isValid ? 'Valid' : 'Invalid'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Block Hash</span>
                    <span className="font-mono text-xs text-gray-700">
                      {result.blockchainVerification.blockHash.substring(0, 16)}...
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Timestamp</span>
                    <span className="text-sm text-gray-700">
                      {new Date(result.blockchainVerification.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* File Information */}
          {result.fileName && (
            <div className="mt-6 bg-white p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <FileText className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">File Information</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Filename:</span>
                  <span className="ml-2 text-gray-900">{result.fileName}</span>
                </div>
                <div>
                  <span className="text-gray-600">Size:</span>
                  <span className="ml-2 text-gray-900">
                    {(result.fileSize / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerificationResult;