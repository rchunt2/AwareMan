
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ fullName: '', phoneNumber: '', discussion: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('https://hooks.zapier.com/hooks/catch/19073117/ucvvcx2/', {
        method: 'POST',
        mode: 'no-cors', // Zapier hooks often require no-cors for simple browser-side posts
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      // Since we use no-cors, we won't get a readable response, but we can assume success if no error is thrown
      setSubmitted(true);
      setFormState({ fullName: '', phoneNumber: '', discussion: '' });
      setTimeout(() => setSubmitted(false), 8000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error sending your message. Please try again or contact BJ directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-arsenal text-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-brandBlue text-sm font-bold uppercase tracking-[0.4em] mb-6">Connect</h2>
          <h3 className="text-4xl md:text-6xl font-bold mb-8 font-serif">Inquiry & <br /><span className="text-exodus">Alliance</span></h3>
          <p className="text-xl text-slate-400 mb-12 font-light leading-relaxed">
            Interested in booking BJ for an engagement or exploring leadership formation? Reach out to start the integration process.
          </p>
          <div className="space-y-10">
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brandBlue border border-white/10 text-2xl">
                <i className="fas fa-envelope-open-text"></i>
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Direct Correspondence</p>
                <p className="text-2xl font-serif">bj@arsenalfitness.com</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brandBlue border border-white/10 text-2xl">
                <i className="fab fa-linkedin-in"></i>
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Professional Network</p>
                <p className="text-2xl font-serif italic">linkedin.com/in/bjmckay</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/[0.02] p-10 md:p-16 rounded-[2.5rem] border border-white/5 backdrop-blur-sm shadow-2xl">
          {submitted ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl border border-green-500/20">
                <i className="fas fa-check"></i>
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Message Received</h3>
              <p className="text-slate-400 font-light">Your inquiry has been logged in the lab. BJ will respond within 48 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">First & Last Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-900 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-1 focus:ring-brandBlue transition-all placeholder:text-slate-700"
                  placeholder="John Doe"
                  value={formState.fullName}
                  onChange={(e) => setFormState({...formState, fullName: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  className="w-full bg-slate-900 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-1 focus:ring-brandBlue transition-all placeholder:text-slate-700"
                  placeholder="(555) 000-0000"
                  value={formState.phoneNumber}
                  onChange={(e) => setFormState({...formState, phoneNumber: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">What do you hope to discuss?</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-slate-900 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-1 focus:ring-brandBlue transition-all placeholder:text-slate-700"
                  placeholder="How can we help your team bridge the gap?"
                  value={formState.discussion}
                  onChange={(e) => setFormState({...formState, discussion: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-exodus hover:bg-white hover:text-arsenal text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-exodus/10 uppercase tracking-widest text-sm flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <i className="fas fa-circle-notch animate-spin"></i>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
