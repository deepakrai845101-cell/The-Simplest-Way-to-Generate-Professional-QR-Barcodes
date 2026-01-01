
import React from 'react';
import { Shield, Map, MonitorSmartphone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-24 border-t border-slate-800 bg-black/40 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-xl">
               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                 <span className="text-sm font-black">B</span>
               </div>
               GeneratorPro
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              The world's most private and powerful browser-based generator. No data collection, ever. 
            </p>
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg text-xs font-bold hover:bg-white/20 transition-all border border-white/10"
              onClick={() => { alert('Use your browser menu -> "Install App" or "Add to Home Screen" to enable offline usage.'); }}
            >
              <MonitorSmartphone className="w-4 h-4" /> Install as PWA
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold flex items-center gap-2"><Map className="w-4 h-4 text-primary" /> Roadmap</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li className="flex items-center gap-2">🔹 Batch ZIP Downloads (Soon)</li>
              <li className="flex items-center gap-2">🔹 Vector SVG Editing</li>
              <li className="flex items-center gap-2">🔹 Color Gradients</li>
              <li className="flex items-center gap-2">🔹 vCard Contact QR</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold">Privacy First</h3>
            <p className="text-xs text-slate-500">
              We leverage modern Web APIs to process everything on your CPU/GPU. 
              No server-side rendering means your sensitive data stays on your hardware.
            </p>
            <div className="flex gap-4">
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded">✔ GDPR READY</span>
              <span className="text-[10px] text-blue-400 font-bold bg-blue-400/10 px-2 py-1 rounded">✔ OPEN SOURCE ENGINE</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/50 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Free Barcode & QR Generator Pro. No Cookies. No Tracking. No Bullshit.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
