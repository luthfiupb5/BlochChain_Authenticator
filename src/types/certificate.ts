export interface Certificate {
  id: string;
  studentSUN: string;
  studentName: string;
  courseName: string;
  instituteName: string;
  instituteId: string;
  grade: string;
  issueDate: string;
  hash: string;
  qrCode: string;
  issuedAt: string;
  verificationCount: number;
}

export interface VerificationResult {
  isValid: boolean;
  certificate?: Certificate;
  tamperDetection?: {
    isAuthentic: boolean;
    confidence: number;
    anomalies: string[];
  };
  blockchainVerification?: {
    isValid: boolean;
    blockHash: string;
    timestamp: string;
  };
}

export interface BlockchainContextType {
  certificates: Certificate[];
  issueCertificate: (data: Omit<Certificate, 'id' | 'hash' | 'issuedAt'>) => Promise<Certificate>;
  verifyCertificate: (hash: string) => Promise<VerificationResult>;
  getCertificatesByStudent: (sun: string) => Promise<Certificate[]>;
}