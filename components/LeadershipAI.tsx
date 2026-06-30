
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { getLeadershipInsight } from '../services/geminiService';

const LeadershipAI: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to the Leadership Lab. I am here to help you integrate the demands of your profession with the calling of your soul. How can we bridge the gap today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    const aiResponse = await getLeadershipInsight(userMessage);
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <section id="ai" className="py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="bg-brandBlue/5 text-brandBlue px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6 inline-block">Consult the Lab</span>
          <h2 className="text-4xl md:text-5xl font-bold text-arsenal mb-6 font-serif">Leadership & Virtue AI</h2>
          <p className="text-slate-600 font-light text-lg">
            Seek insights grounded in the synthesis of Faith, Fitness, and Leadership.
          </p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 flex flex-col h-[650px]">
          <div className="bg-arsenal p-8 flex items-center justify-between text-white border-b-4 border-brandBlue">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold text-brandBlue border border-brandBlue/30">BJ</div>
              <div>
                <h3 className="font-bold text-lg">Integrated Insights</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Grounded in the Divine Rhythm</p>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-2xl shadow-sm ${m.role === 'user' ? 'bg-brandBlue text-white rounded-tr-none' : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'}`}>
                  <p className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-5 rounded-2xl rounded-tl-none shadow-sm flex gap-2">
                  <div className="w-2 h-2 bg-brandBlue rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-brandBlue rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-brandBlue rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-6 bg-white border-t border-slate-100 flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="How do I lead through spiritual resistance?"
              className="flex-1 px-6 py-4 bg-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brandBlue text-slate-900 placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-arsenal text-white w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-brandBlue transition-all disabled:opacity-50 shadow-lg"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadershipAI;
