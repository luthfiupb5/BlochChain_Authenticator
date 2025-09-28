import { Certificate, VerificationResult } from '../types/certificate';
import { v4 as uuidv4 } from 'uuid';
import CryptoJS from 'crypto-js';

export class BlockchainService {
  private certificates: Map<string, Certificate> = new Map();
  private blocks: Array<{ hash: string; previousHash: string; timestamp: string; data: any }> = [];

  constructor() {
    // Initialize genesis block
    this.blocks.push({
      hash: '0000000000000000000000000000000000000000000000000000000000000000',
      previousHash: '',
      timestamp: new Date().toISOString(),
      data: { type: 'genesis' }
    });
  }

  async issueCertificate(data: Omit<Certificate, 'id' | 'hash' | 'issuedAt'>): Promise<Certificate> {
    const id = uuidv4();
    const certificateData = {
      ...data,
      id,
      issuedAt: new Date().toISOString(),
      verificationCount: 0,
    };

    // Generate hash
    const hash = this.generateHash(certificateData);
    const certificate: Certificate = {
      ...certificateData,
      hash,
    };

    // Add to blockchain
    await this.addBlock(certificate);
    this.certificates.set(hash, certificate);

    return certificate;
  }

  async verifyCertificate(hash: string): Promise<VerificationResult> {
    const certificate = this.certificates.get(hash);
    
    if (!certificate) {
      return {
        isValid: false,
        blockchainVerification: {
          isValid: false,
          blockHash: '',
          timestamp: new Date().toISOString(),
        }
      };
    }

    // Simulate blockchain verification
    const block = this.blocks.find(b => 
      b.data.hash === hash
    );

    return {
      isValid: true,
      certificate,
      blockchainVerification: {
        isValid: true,
        blockHash: block?.hash || '',
        timestamp: block?.timestamp || new Date().toISOString(),
      }
    };
  }

  private generateHash(data: any): string {
    return CryptoJS.SHA256(JSON.stringify(data)).toString();
  }

  private async addBlock(certificate: Certificate): Promise<void> {
    const previousBlock = this.blocks[this.blocks.length - 1];
    const blockData = {
      certificate,
      timestamp: new Date().toISOString(),
    };

    const block = {
      hash: this.generateHash(blockData),
      previousHash: previousBlock.hash,
      timestamp: new Date().toISOString(),
      data: blockData,
    };

    this.blocks.push(block);
  }

  async getBlockchainStats(): Promise<{ totalBlocks: number; totalCertificates: number }> {
    return {
      totalBlocks: this.blocks.length,
      totalCertificates: this.certificates.size,
    };
  }
}