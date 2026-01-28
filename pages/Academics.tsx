
import React from 'react';
import { motion } from 'framer-motion';
import { ACADEMIC_DATA } from '../constants';

const Academics: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Educational Streams
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-8"
          >
            Diverse Paths to <span className="text-brand-red">Success</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-xl"
          >
            We offer specialized curriculums recognized by national and provincial boards, ensuring our students meet the highest academic standards.
          </motion.p>
        </div>

        <div className="space-y-24">
          {ACADEMIC_DATA.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}
            >
              <div className="lg:w-1/2">
                <div className="relative group">
                  <div className="absolute inset-0 bg-brand-red rounded-[2rem] translate-x-4 translate-y-4 -z-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-all duration-300" />
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="rounded-[2rem] shadow-2xl w-full h-[500px] object-cover"
                  />
                  <div className="absolute bottom-10 left-10 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-xs border border-brand-red/20">
                    <p className="text-brand-red font-black text-xs uppercase tracking-widest mb-2">Registered Board</p>
                    <p className="font-bold text-gray-800">{item.board}</p>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-4xl font-black mb-6">{item.title}</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {item.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {item.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="w-8 h-8 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mr-3 text-sm">
                        <i className="fa-solid fa-check"></i>
                      </div>
                      <span className="font-bold text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="px-10 py-4 bg-black text-white font-bold rounded-full uppercase tracking-widest hover:bg-brand-red transition-all shadow-xl">
                  Curriculum Guide
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Board Logo Placeholder */}
        <div className="mt-32 pt-20 border-t border-gray-100 text-center">
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-12">Affiliated with</p>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="w-32 h-32 flex flex-col items-center justify-center bg-gray-50 rounded-full p-4">
              <span className="text-xl font-black">BSEK</span>
              <span className="text-[10px] font-bold">Karachi</span>
            </div>
            <div className="w-32 h-32 flex flex-col items-center justify-center bg-gray-50 rounded-full p-4">
              <span className="text-xl font-black">ZIAUDDIN</span>
              <span className="text-[10px] font-bold">Board</span>
            </div>
            <div className="w-32 h-32 flex flex-col items-center justify-center bg-gray-50 rounded-full p-4">
              <span className="text-xl font-black">SBTE</span>
              <span className="text-[10px] font-bold">Sindh</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academics;
