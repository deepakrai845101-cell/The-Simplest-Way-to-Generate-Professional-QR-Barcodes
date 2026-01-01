import React from 'react';
import { ShoppingBag, Truck, Globe, Package, Store } from 'lucide-react';

const BusinessLogos: React.FC = () => {
  const industries = [
    { name: 'Retail', icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Logistics', icon: <Truck className="w-5 h-5" /> },
    { name: 'E-commerce', icon: <Globe className="w-5 h-5" /> },
    { name: 'Warehousing', icon: <Package className="w-5 h-5" /> },
    { name: 'Small Business', icon: <Store className="w-5 h-5" /> },
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-4 max-w-6xl">
        <p className="text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-10">
          Trusted by Professionals Across Industries
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20">
          {industries.map((industry) => (
            <div 
              key={industry.name} 
              className="flex items-center gap-3 text-slate-400 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default group"
            >
              <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:border-primary/20 transition-colors">
                {industry.icon}
              </div>
              <span className="text-sm font-semibold tracking-tight">{industry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessLogos;