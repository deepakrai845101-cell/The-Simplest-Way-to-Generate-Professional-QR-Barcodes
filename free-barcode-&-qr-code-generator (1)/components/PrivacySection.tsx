import React from 'react';
import { Lock, EyeOff, ServerOff, ShieldCheck } from 'lucide-react';

const PrivacySection: React.FC = () => {
  const cards = [
    {
      icon: <Lock className="text-primary w-6 h-6" />,
      title: "Built-In Security",
      desc: "Your browser does all the work. Your data never touches our database."
    },
    {
      icon: <EyeOff className="text-cyan-500 w-6 h-6" />,
      title: "Zero Tracking",
      desc: "We don't use cookies or trackers. Your usage is entirely anonymous."
    },
    {
      icon: <ServerOff className="text-blue-400 w-6 h-6" />,
      title: "No Data Logs",
      desc: "Because we don't save anything, there's nothing to leak or steal."
    }
  ];

  return (
    <section className="py-24 relative px-4">
      <div className="glass-panel rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
          <ShieldCheck className="w-80 h-80 text-white" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Your Privacy is Standard.</h2>
          <p className="text-xl text-slate-400 mb-16 leading-relaxed">
            Most "free" tools track your data. We built GeneratorPro to be different: 
            A high-speed tool that respects your right to privacy by default.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {cards.map((card, i) => (
              <div key={i} className="p-10 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group">
                <div className={`mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {card.icon}
                </div>
                <h3 className="font-bold text-white text-xl mb-3">{card.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacySection;