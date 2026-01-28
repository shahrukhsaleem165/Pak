
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ADMISSION_STEPS } from '../constants';

const Admissions: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);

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
            Admissions Open
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-8"
          >
            Join the <span className="text-brand-red">Elite</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-xl"
          >
            Start your journey toward academic excellence. Our streamlined admission process ensures a transparent and supportive transition into PTA.
          </motion.p>
        </div>

        {/* Stepper Process */}
        <div className="max-w-6xl mx-auto mb-32">
          {/* Visual Stepper */}
          <div className="relative flex justify-between items-center mb-16 px-4">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 -z-10" />
            <div className="absolute top-1/2 left-0 h-1 bg-brand-red -translate-y-1/2 -z-10 transition-all duration-500" style={{ width: `${((activeStep - 1) / (ADMISSION_STEPS.length - 1)) * 100}%` }} />
            
            {ADMISSION_STEPS.map((step) => (
              <button 
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className="flex flex-col items-center relative group"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-black border-4 transition-all duration-300 ${
                  activeStep >= step.id ? 'bg-brand-red text-white border-brand-red shadow-xl' : 'bg-white text-gray-300 border-gray-100'
                }`}>
                  {activeStep > step.id ? <i className="fa-solid fa-check"></i> : step.id}
                </div>
                <span className={`absolute -bottom-8 font-bold text-xs uppercase tracking-widest w-max transition-colors ${
                  activeStep >= step.id ? 'text-brand-red' : 'text-gray-400'
                }`}>
                  {step.title}
                </span>
              </button>
            ))}
          </div>

          {/* Step Detail Card */}
          <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full translate-x-1/2 -translate-y-1/2 opacity-50 -z-0" />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex flex-col md:flex-row items-center gap-12"
              >
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-[2rem] bg-brand-red text-white flex items-center justify-center text-5xl md:text-7xl shadow-2xl">
                  <i className={`fa-solid ${ADMISSION_STEPS[activeStep - 1].icon}`}></i>
                </div>
                <div className="flex-grow text-center md:text-left">
                  <span className="text-brand-red font-black text-sm uppercase tracking-[0.2em] mb-4 block">Step 0{activeStep}</span>
                  <h3 className="text-4xl font-black mb-6">{ADMISSION_STEPS[activeStep - 1].title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-xl">
                    {ADMISSION_STEPS[activeStep - 1].description} We guide you through every milestone to ensure you're ready for the academic challenges ahead.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <button className="px-8 py-3 bg-brand-red text-white font-bold rounded-full uppercase tracking-widest hover:bg-black transition-all shadow-lg">
                      Schedule Now
                    </button>
                    {activeStep < 4 && (
                      <button 
                        onClick={() => setActiveStep(prev => prev + 1)}
                        className="px-8 py-3 border-2 border-gray-200 text-gray-800 font-bold rounded-full uppercase tracking-widest hover:border-brand-red hover:text-brand-red transition-all"
                      >
                        Next Step
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Requirements Grid */}
        <div className="py-24 bg-black rounded-[4rem] text-white overflow-hidden">
          <div className="container mx-auto px-12">
            <h2 className="text-4xl font-black text-center mb-16">Document Checklist</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Previous Results', detail: 'Original transcripts from the last attended school.' },
                { title: 'Form B / CNIC', detail: 'Copy of identity document for both student and guardian.' },
                { title: 'Photographs', detail: '4 passport-size photographs with blue background.' },
                { title: 'Leaving Certificate', detail: 'Original migration/school leaving certificate.' }
              ].map((item, idx) => (
                <div key={idx} className="p-8 bg-gray-900 rounded-3xl border border-gray-800 hover:border-brand-red transition-all group">
                  <div className="w-12 h-12 rounded-full bg-brand-red flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <i className="fa-solid fa-file-pdf"></i>
                  </div>
                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
