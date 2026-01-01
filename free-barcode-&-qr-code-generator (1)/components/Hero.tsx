import React from 'react';
import { ShieldCheck, Zap, Download, MousePointer2, Sparkles, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToTool = () => {
    document.getElementById('tool-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="text-center pt-24 pb-20 px-4 animate-fade-in">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-bold mb-8 tracking-widest uppercase">
        <Sparkles className="w-3.5 h-3.5" /> Private • Instant • No Signup
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
        The Simple Way to <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
          Generate Pro Codes
        </span>
      </h1>
      
      <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-6 font-normal leading-relaxed">
        Create high-resolution QR and Barcodes for print or digital use. 
        Your data never leaves your device—it stays <span className="text-white font-semibold">100% private</span> and secure.
      </p>

      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="flex -space-x-2">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-dark bg-slate-700 flex items-center justify-center text-[10px] font-bold text-white">
              {String.fromCharCode(64 + i)}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-dark bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
            +
          </div>
        </div>
        <div className="text-left">
          <div className="flex items-center gap-1 text-yellow-400">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
          </div>
          <p className="text-xs text-slate-400 font-medium">
            Used by <span className="text-white">12,000+ creators</span> every month
          </p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mb-20">
        <button 
          onClick={scrollToTool}
          className="group relative px-10 py-4.5 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center gap-3 shadow-lg shadow-blue-500/25 active:scale-95 py-4"
        >
          <MousePointer2 className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          Create Your Code
        </button>
        <button 
          onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-10 py-4.5 bg-white/5 text-white border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all active:scale-95 py-4"
        >
          See How It Works
        </button>
      </div>
      
      <div className="flex flex-wrap justify-center items-center gap-x-14 gap-y-8 opacity-70">
        <div className="flex items-center gap-3 text-slate-200 font-medium">
          <ShieldCheck className="w-6 h-6 text-cyan-400" /> Print-Ready Files
        </div>
        <div className="flex items-center gap-3 text-slate-200 font-medium">
          <Zap className="w-6 h-6 text-yellow-400" /> No Watermarks
        </div>
        <div className="flex items-center gap-3 text-slate-200 font-medium">
          <Download className="w-6 h-6 text-blue-400" /> Free Forever
        </div>
      </div>
    </section>
  );
};

export default Hero;