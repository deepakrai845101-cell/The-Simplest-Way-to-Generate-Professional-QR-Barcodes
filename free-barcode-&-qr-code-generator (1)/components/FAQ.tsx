import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`mb-4 overflow-hidden rounded-2xl border transition-all ${isOpen ? 'bg-white/5 border-white/20' : 'bg-transparent border-white/10 hover:border-white/20'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 px-8 flex justify-between items-center text-left transition-colors"
      >
        <span className="text-lg font-semibold text-white">{question}</span>
        <div className="flex-shrink-0 ml-4 p-2 bg-white/5 rounded-full">
          {isOpen ? <Minus className="w-5 h-5 text-cyan-400" /> : <Plus className="w-5 h-5 text-primary" />}
        </div>
      </button>
      {isOpen && (
        <div className="px-8 pb-8 animate-fade-in">
          <p className="text-slate-400 leading-relaxed font-medium">{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Is this tool completely free?",
      answer: "Yes, our tool is 100% free with no hidden charges. We don't require any signup, and we don't add watermarks to your generated codes."
    },
    {
      question: "Where is my data stored?",
      answer: "Nowhere. Your data stays on your device. All code generation happens locally in your browser memory via industry-standard open source libraries."
    },
    {
      question: "Can I use these for commercial purposes?",
      answer: "Absolutely. The codes generated are yours to use for any personal or commercial project. There are no licensing restrictions."
    },
    {
      question: "Does it work on smartphones?",
      answer: "Yes, the tool is fully responsive. You can generate, customize, and download codes directly on your mobile device."
    },
    {
      question: "What formats are supported?",
      answer: "We support standard QR codes and multiple barcode formats including Code128 and EAN-13, ensuring compatibility with most scanners."
    }
  ];

  return (
    <section className="max-w-4xl mx-auto py-24 px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Common Questions</h2>
        <p className="text-slate-400">Everything you need to know about GeneratorPro.</p>
      </div>
      <div className="space-y-2">
        {faqs.map((faq, idx) => (
          <FAQItem key={idx} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;