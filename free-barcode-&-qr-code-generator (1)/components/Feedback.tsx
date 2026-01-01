import React, { useState } from 'react';
import { Star, MessageSquareQuote } from 'lucide-react';

const Feedback: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);

  const testimonials = [
    { text: "Best QR generator I've used. Actually private and no watermarks.", author: "Anonymous User" },
    { text: "The bulk mode saved me hours of work. Clean UI.", author: "Graphic Designer" },
    { text: "Fast, reliable, and works perfectly on mobile.", author: "Field Manager" }
  ];

  return (
    <section className="py-24 max-w-5xl mx-auto px-4">
      <div className="glass-panel rounded-[3rem] p-12 md:p-16 flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-6">Love our tool?</h2>
          <p className="text-slate-400 mb-8 font-medium">Your anonymous feedback helps us improve without compromising your identity.</p>
          
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => setRating(star)}
                className="transition-transform active:scale-90"
              >
                <Star
                  className={`w-8 h-8 ${
                    (hovered || rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'
                  }`}
                />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-emerald-400 text-sm font-bold animate-fade-in">Thanks for the rating!</p>
          )}
        </div>

        <div className="flex-1 space-y-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
              <div className="flex gap-4">
                <MessageSquareQuote className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="text-slate-300 text-sm italic mb-3">"{t.text}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-slate-700" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.author}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;