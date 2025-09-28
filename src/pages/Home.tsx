import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileCheck, Award, Users, Lock, Zap, CheckCircle, Globe } from 'lucide-react';
import FeatureCard from '../components/ui/FeatureCard';
import StatsCard from '../components/ui/StatsCard';

const Home = () => {
  const features = [
    {
      icon: Lock,
      title: 'Blockchain Security',
      description: 'Immutable certificate storage using advanced blockchain technology',
    },
    {
      icon: Zap,
      title: 'AI Tamper Detection',
      description: 'Advanced AI algorithms detect forgeries and anomalies instantly',
    },
    {
      icon: CheckCircle,
      title: 'Instant Verification',
      description: 'Real-time certificate validation for employers and institutions',
    },
    {
      icon: Globe,
      title: 'Digital Watermarking',
      description: 'Invisible QR codes and steganographic security features',
    },
  ];

  const stats = [
    { label: 'Certificates Secured', value: '250K+', icon: Award },
    { label: 'Institutions Connected', value: '150+', icon: Users },
    { label: 'Verifications Daily', value: '5K+', icon: FileCheck },
    { label: 'Success Rate', value: '99.9%', icon: Shield },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Secure Your Academic
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              {' '}Credentials
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Blockchain-secured, AI-powered platform for authenticating academic certificates 
            and preventing forgeries across Jharkhand's educational institutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/verify"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Verify Certificate
            </Link>
            <Link
              to="/dashboard"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all transform hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Security Features
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Cutting-edge technology protecting educational credentials
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white rounded-2xl">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Issue</h3>
              <p className="text-gray-600">
                Institutions issue certificates with blockchain hashing and digital watermarks
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Lock className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Secure</h3>
              <p className="text-gray-600">
                Certificates are stored immutably on blockchain with AI-powered tamper detection
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Verify</h3>
              <p className="text-gray-600">
                Instant verification through QR codes, SUN lookup, or document upload
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Secure Your Credentials?
          </h2>
          <p className="text-xl mb-8">
            Join thousands of institutions already using SecureCert for tamper-proof credential management
          </p>
          <Link
            to="/dashboard"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 inline-block"
          >
            Start Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;