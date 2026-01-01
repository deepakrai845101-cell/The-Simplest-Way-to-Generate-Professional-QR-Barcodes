import React from 'react';
import { Type, Download, Palette } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Type className="w-7 h-7" />,
      color: "bg-blue-500",
      title: "1. Paste Your Data",
      description: "Enter your URL or text. Everything is processed instantly on your computer, never sent to a server."
    },
    {
      icon: <Palette className="w-7 h-7" />,
      color: "bg-cyan-500",
      title: "2. Personalize",
      description: "Adjust colors and margins to match your specific needs. The preview updates in real-time."
    },
    {
      icon: <Download className="w-7 h-7" />,
      color: "bg-blue-600",
      title: "3. Export Instantly",
      description: "Download a clean, high-resolution PNG file. It's scan-tested and ready for immediate professional use."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">A Clean, Professional Process</h2>
        <p className="text-slate-400 text-lg">No accounts, no delays, no nonsense.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4">
        {steps.map((step, idx) => (
          <div key={idx} className="saas-card group p-10 rounded-[2.5rem] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2">
            <div className={`mb-8 p-5 ${step.color} rounded-2xl shadow-lg text-white`}>
              {step.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>
            <p className="text-slate-500 leading-relaxed font-medium">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;