import React, { createContext, useContext, useState } from 'react';
import { BlockchainService } from '../services/blockchain';
import { Certificate, BlockchainContextType } from '../types/certificate';

const BlockchainContext = createContext<BlockchainContextType | undefined>(undefined);

export const useBlockchain = () => {
  const context = useContext(BlockchainContext);
  if (context === undefined) {
    throw new Error('useBlockchain must be used within a BlockchainProvider');
  }
  return context;
};

export const BlockchainProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const blockchainService = new BlockchainService();

  const issueCertificate = async (certificateData: Omit<Certificate, 'id' | 'hash' | 'issuedAt'>) => {
    const certificate = await blockchainService.issueCertificate(certificateData);
    setCertificates(prev => [...prev, certificate]);
    return certificate;
  };

  const verifyCertificate = async (hash: string) => {
    return await blockchainService.verifyCertificate(hash);
  };

  const getCertificatesByStudent = async (sun: string) => {
    return certificates.filter(cert => cert.studentSUN === sun);
  };

  return (
    <BlockchainContext.Provider value={{
      certificates,
      issueCertificate,
      verifyCertificate,
      getCertificatesByStudent,
    }}>
      {children}
    </BlockchainContext.Provider>
  );
};