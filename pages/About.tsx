
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const timeline = [
    { year: '1993', event: 'Pak Talent Academy Founded', detail: 'Established with the vision of providing high-quality educational foundation to the youth of North Karachi.' },
    { year: '2005', event: 'Expansion of Facilities', detail: 'Inauguration of modern science labs and a comprehensive library to support secondary education.' },
    { year: '2012', event: 'Board Merit Awards', detail: 'Received the first Excellence Award from BSEK for achieving 100% results with multiple board positions.' },
    { year: '2018', event: 'College & Technical Launch', detail: 'Expansion into Ziauddin Board and SBTE technical certification programs.' },
    { year: '2024', event: 'Digital Transformation', detail: 'Launched the modern student portal and smart classroom initiatives.' }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Our Legacy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-8"
          >
            A Tradition of <span className="text-brand-red">Excellence</span> Since 1993
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-xl leading-relaxed"
          >
            Pak Talent Academy (PTA) is more than just a school; it's a cradle of innovation and character building. We empower our students with the skills, values, and knowledge to thrive in a globalized world.
          </motion.p>
        </div>

        {/* Leadership Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-8 border-t-8 border-brand-red rounded-tl-3xl -z-10" />
            <img 
              src="/images/result_day.png" 
              alt="Leadership" 
              className="rounded-3xl shadow-2xl w-full"
            />
            <div className="absolute bottom-6 right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-sm">
              <h3 className="text-xl font-bold mb-1">Sir Syed Sohail Ahmed</h3>
              <p className="text-brand-red font-bold text-sm uppercase tracking-widest">Founder & Managing Director</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-black">Visionary Leadership</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Under the stewardship of Sir Syed Sohail Ahmed, PTA has grown from a local initiative to a hallmark of educational quality in Karachi. His philosophy centers on the dual development of intellectual capacity and moral uprightness.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-6 bg-gray-50 rounded-2xl">
                <div className="w-12 h-12 bg-brand-red text-white rounded-xl flex items-center justify-center text-xl mb-4">
                  <i className="fa-solid fa-eye"></i>
                </div>
                <h4 className="font-bold text-lg mb-2">Our Vision</h4>
                <p className="text-gray-500 text-sm">To be a globally recognized institution that produces resilient, skilled, and ethical leaders.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl">
                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center text-xl mb-4">
                  <i className="fa-solid fa-bullseye"></i>
                </div>
                <h4 className="font-bold text-lg mb-2">Our Mission</h4>
                <p className="text-gray-500 text-sm">Providing rigorous academic standards and holistic development through innovative teaching methods.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <div className="py-24 bg-gray-50 rounded-[4rem]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-4xl font-black text-center mb-20">The Journey</h2>
            <div className="relative border-l-4 border-brand-red/20 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2">
              {timeline.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative mb-16 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16 md:text-right ml-10 md:ml-0' : 'md:pl-16 md:ml-auto ml-10'}`}
                >
                  {/* Dot */}
                  <div className="absolute top-0 left-[-24px] md:left-auto md:right-[-12px] w-6 h-6 rounded-full bg-brand-red border-4 border-white shadow-lg z-10" style={{ left: idx % 2 !== 0 ? '-12px' : undefined }}></div>
                  
                  <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
                    <span className="inline-block px-4 py-1 bg-brand-red text-white text-xs font-black rounded-full mb-4 uppercase tracking-widest">{item.year}</span>
                    <h4 className="text-xl font-bold mb-3">{item.event}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
