import React from 'react';
import { Shield, Smartphone, Zap, CheckCircle, Award, Coffee } from 'lucide-react';

const TrustSignals: React.FC = () => {
  const benefits = [
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "Genuine Privacy",
      description: "All processing is handled by your device. We don't store, share, or sell any of your information."
    },
    {
      icon: <Award className="w-6 h-6 text-blue-500" />,
      title: "No Hidden Costs",
      description: "Everything is free. No tiered pricing, no watermarks, and no sign-up needed."
    },
    {
      icon: <Coffee className="text-amber-500 w-6 h-6" />,
      title: "Professional Quality",
      description: "Clean, high-resolution outputs designed to scan reliably every time, on any surface."
    }
  ];

  return (
    <section className="py-24 px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Trusted by Professionals</h2>
        <p className="text-slate-400 text-lg">A reliable tool for high-speed generation.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {benefits.map((benefit, idx) => (
          <div key={idx} className="saas-card p-10 rounded-[2rem] border border-slate-100 group hover:shadow-2xl transition-all duration-500">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              {benefit.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
            <p className="text-slate-500 leading-relaxed font-medium">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustSignals;