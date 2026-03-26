import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  // ✅ AUTO SWITCH (LOCAL + LIVE)
  const API_URL =
    import.meta.env.MODE === "development"
      ? "http://localhost:5000"
      : "https://portfolio-backend-qt7l.onrender.com";

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    const fd = new FormData(e.target);

    try {
      const response = await fetch(`${API_URL}/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          message: fd.get("message")
        })
      });

      if (response.ok) {
        setStatus({ type: 'success', msg: 'Machi! Message sent successfully! ✅' });
        e.target.reset();
      } else {
        const err = await response.json();
        setStatus({ type: 'error', msg: err?.error?.message || 'Failed to send message ❌' });
      }

    } catch (err) {
      setStatus({ type: 'error', msg: 'Server error. Try again ❌' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        
        {/* LEFT SIDE */}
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
              MERN Stack opportunities-kku naan ready! Feel free to reach out.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <Mail className="text-brand-blue" size={28} />
              <p className="text-white font-bold">selvamthirumal22@gmail.com</p>
            </div>

            <div className="flex items-center gap-6">
              <Phone className="text-brand-blue" size={28} />
              <p className="text-white font-bold">+91 9047150641</p>
            </div>

            <div className="flex items-center gap-6">
              <MapPin className="text-brand-blue" size={28} />
              <p className="text-white font-bold">Tiruvannamalai, Tamil Nadu</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <form 
            onSubmit={handleSend} 
            className="bg-slate-900/50 border border-white/10 p-8 rounded-3xl space-y-6"
          >
            <input 
              name="name"
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-xl bg-black/40 text-white"
            />

            <input 
              name="email"
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-xl bg-black/40 text-white"
            />

            <textarea 
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="w-full p-4 rounded-xl bg-black/40 text-white"
            />

            <button 
              disabled={loading}
              className="w-full bg-blue-500 py-4 rounded-xl text-white font-bold flex justify-center items-center gap-2"
            >
              {loading ? "Sending..." : <>Send Message <Send size={18} /></>}
            </button>

            {status.msg && (
              <div className={`p-3 rounded-xl text-center font-bold ${
                status.type === 'success' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {status.msg}
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}