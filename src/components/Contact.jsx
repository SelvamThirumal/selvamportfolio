import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    const fd = new FormData(e.target);
    
    try {
      // Brevo API call
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': import.meta.env.VITE_BREVO_API_KEY, 
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          sender: { name: fd.get('name'), email: fd.get('email') },
          to: [{ email: 'selvamthirumal22@gmail.com', name: 'Selvam T' }],
          subject: `Portfolio Inquiry from ${fd.get('name')}`,
          textContent: `Message: ${fd.get('message')} \n\nFrom: ${fd.get('email')}`
        })
      });

      if (response.ok) {
        setStatus({ type: 'success', msg: 'Machi! Message sent successfully! ✅' });
        e.target.reset();
      } else {
        throw new Error();
      }
    } catch (err) {
      setStatus({ type: 'error', msg: 'Server busy. Please try again later! ❌' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        
        {/* Left Side: Contact Details */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-white">
              Get In <span className="text-brand-blue">Touch_</span>
            </h2>
            <p className="text-slate-300 mt-6 text-lg leading-relaxed max-w-md">
              MERN Stack opportunities-kku naan ready! Feel free to reach out for collaborations or just a tech chat.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-brand-blue/10 border border-brand-blue/30 rounded-2xl group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                <Mail className="text-brand-blue group-hover:text-white" size={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-black tracking-[0.2em]">Email Me</p>
                <p className="text-xl font-bold text-white">selvamthirumal22@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-brand-blue/10 border border-brand-blue/30 rounded-2xl group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                <Phone className="text-brand-blue group-hover:text-white" size={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-black tracking-[0.2em]">Call Me</p>
                <p className="text-xl font-bold text-white">+91 9047150641</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-brand-blue/10 border border-brand-blue/30 rounded-2xl group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                <MapPin className="text-brand-blue group-hover:text-white" size={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-black tracking-[0.2em]">Location</p>
                <p className="text-xl font-bold text-white">Tiruvannamalai, Tamil Nadu</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Decorative Background Glow */}
          <div className="absolute -inset-4 bg-brand-blue/10 blur-3xl rounded-full opacity-50" />

          <form 
            onSubmit={handleSend} 
            className="relative z-10 bg-slate-900/50 border border-white/10 p-8 md:p-10 rounded-[40px] backdrop-blur-2xl shadow-2xl space-y-6"
          >
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Your Name</label>
              <input 
                name="name" 
                type="text" 
                placeholder="Selvam T" 
                className="w-full p-4 bg-black/40 border border-white/10 rounded-2xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all text-white font-medium" 
                required 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
              <input 
                name="email" 
                type="email" 
                placeholder="selvam@example.com" 
                className="w-full p-4 bg-black/40 border border-white/10 rounded-2xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all text-white font-medium" 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Message</label>
              <textarea 
                name="message" 
                rows="4" 
                placeholder="Hi Selvam, I saw your portfolio..." 
                className="w-full p-4 bg-black/40 border border-white/10 rounded-2xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all text-white font-medium resize-none" 
                required 
              />
            </div>

            <button 
              disabled={loading}
              className="w-full bg-brand-blue hover:bg-blue-600 py-5 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-blue/20"
            >
              {loading ? (
                "Sending..."
              ) : (
                <>Send Message <Send size={20} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>

            {/* Success/Error Feedback */}
            {status.msg && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl font-bold text-sm ${
                  status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}
              >
                {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                {status.msg}
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}