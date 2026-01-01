import React from 'react';
import Hero from './components/Hero';
import CodeGenerator from './components/CodeGenerator';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import PrivacySection from './components/PrivacySection';
import TrustSignals from './components/TrustSignals';
import Feedback from './components/Feedback';
import Footer from './components/Footer';
import BusinessLogos from './components/BusinessLogos';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen text-slate-800">
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        <Hero />
        
        <div className="mb-16">
          <BusinessLogos />
        </div>
        
        <div id="tool-section" className="mt-12">
          <CodeGenerator />
        </div>

        <div className="mt-20 space-y-8">
          <HowItWorks />
          <TrustSignals />
          <PrivacySection />
          <Feedback />
          <FAQ />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;