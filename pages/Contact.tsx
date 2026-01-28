
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-8"
          >
            Connect With Our <span className="text-brand-red">Campus</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-xl"
          >
            Have questions about admissions or academics? Our team is here to help you navigate your educational path.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-8">
              <h2 className="text-4xl font-black mb-8">Location & Info</h2>
              
              <div className="flex items-start gap-6 p-8 bg-gray-50 rounded-3xl border border-gray-100 group hover:border-brand-red transition-all">
                <div className="w-14 h-14 bg-brand-red text-white rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Main Campus</h4>
                  <p className="text-gray-500 font-medium">232G+CHV, Gulshan-E-Ghazi, 5-D Sector 5 D, North Karachi, Karachi, Pakistan.</p>
                  <a href="https://maps.google.com" target="_blank" className="text-brand-red text-sm font-bold uppercase tracking-wider mt-4 inline-block hover:underline">Open in Maps</a>
                </div>
              </div>

              <div className="flex items-start gap-6 p-8 bg-gray-50 rounded-3xl border border-gray-100 group hover:border-brand-red transition-all">
                <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Call Us Anytime</h4>
                  <p className="text-gray-500 font-medium">Administration: +92 313 0711235</p>
                  <p className="text-gray-500 font-medium">Information: +92 21 3XXXXXXX</p>
                </div>
              </div>

              <div className="flex items-start gap-6 p-8 bg-gray-50 rounded-3xl border border-gray-100 group hover:border-brand-red transition-all">
                <div className="w-14 h-14 bg-red-50 text-brand-red rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Email Support</h4>
                  <p className="text-gray-500 font-medium">admissions@paktalent.edu.pk</p>
                  <p className="text-gray-500 font-medium">support@paktalent.edu.pk</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl border border-gray-100"
          >
            <h3 className="text-3xl font-black mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Student Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-red transition-all" placeholder="Enter Full Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Parent/Guardian Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-red transition-all" placeholder="Enter Guardian Name" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Email Address</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-red transition-all" placeholder="example@email.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Phone Number</label>
                  <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-red transition-all" placeholder="+92 XXX XXXXXXX" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Interested Course</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-red transition-all">
                  <option>Select Option</option>
                  <option>Secondary (BSEK)</option>
                  <option>College (Ziauddin)</option>
                  <option>Technical (SBTE)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Your Message</label>
                <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-red transition-all" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full py-5 bg-brand-red text-white font-black rounded-xl uppercase tracking-widest hover:bg-black transition-all shadow-xl transform active:scale-95">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <div className="h-[500px] w-full bg-gray-100 rounded-[3rem] overflow-hidden shadow-inner relative">
          <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
             <i className="fa-solid fa-map-location-dot text-6xl mb-4"></i>
             <p className="font-bold text-lg">Interactive Map Integration</p>
             <p className="text-sm">Gulshan-E-Ghazi, North Karachi</p>
          </div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14467.433877995663!2d67.0371302!3d24.9780598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb34015f0134f5d%3A0x7d206f36306c4a47!2sGulshan-e-Ghazi%20North%20Karachi%20Karachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
