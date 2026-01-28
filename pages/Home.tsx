
import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { STATS, ACADEMIC_DATA } from '../constants';
import { StatItem } from '../types';

// Defining CounterProps to allow for React's key prop when using the component in a list with spread operator
interface CounterProps extends StatItem {
  key?: React.Key;
}

const Counter = ({ value, label, icon }: CounterProps) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-xl border-b-[6px] border-brand-red transform hover:-translate-y-2 transition-transform duration-300"
    >
      <div className="w-20 h-20 bg-red-50 text-brand-red rounded-full flex items-center justify-center text-3xl mb-6 shadow-sm">
        <i className={`fa-solid ${icon}`}></i>
      </div>
      <h3 className="text-5xl font-black text-black mb-2 tracking-tight">{value}</h3>
      <p className="text-gray-500 font-bold text-sm uppercase tracking-wider">{label}</p>
    </motion.div>
  );
};

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Building Futures Since 1993",
      subtitle: "Join Pak Talent Academy for unparalleled academic excellence.",
      image: "/images/teachers_day.jpg",
      cta: "Explore Programs"
    },
    {
      title: "Where Stars Are Born",
      subtitle: "600+ A-Grades secured by our brilliant students in recent boards.",
      image: "/images/pak_day.png",
      cta: "View Results"
    },
    {
      title: "Holistic Development",
      subtitle: "Beyond textbooks: Ethics, Sports, and Technical Skills.",
      image: "/images/ethic_day.png",
      cta: "Admission Policy"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="flex flex-col">
      {/* Hero Carousel */}
      <section className="relative h-screen min-h-[600px] overflow-hidden bg-black">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/50 z-10" />
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover transform scale-105"
            />
          </motion.div>
        ))}

        <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl">
            <motion.div
              key={currentSlide}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block px-4 py-1.5 bg-brand-red text-white text-xs font-bold uppercase tracking-widest rounded mb-6">
                Education Excellence
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                {slides[currentSlide].title.split(' ').map((word, i) => 
                  word === 'Futures' || word === 'Stars' || word === 'Development' ? 
                  <span key={i} className="text-brand-red">{word} </span> : word + ' '
                )}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-10 font-medium max-w-2xl leading-relaxed">
                {slides[currentSlide].subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/admissions" className="px-10 py-4 bg-brand-red text-white font-bold rounded-full uppercase tracking-widest hover:bg-white hover:text-black transition-all transform hover:-translate-y-1 shadow-lg">
                  Enroll Today
                </Link>
                <Link to="/academics" className="px-10 py-4 border-2 border-white text-white font-bold rounded-full uppercase tracking-widest hover:bg-white hover:text-black transition-all transform hover:-translate-y-1 shadow-lg">
                  {slides[currentSlide].cta}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`w-12 h-1.5 rounded-full transition-all duration-300 ${currentSlide === i ? 'bg-brand-red' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 -mt-48 relative z-30">
            {STATS.map((stat, idx) => (
              <Counter key={idx} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Welcome / Founder Message */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-50 rounded-full -z-10 blur-3xl opacity-50" />
              <div className="border-[15px] border-brand-red/10 rounded-2xl p-4">
                <img 
                  src="/images/function_day.jpg" 
                  alt="Sir Syed Sohail Ahmed" 
                  className="rounded-xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-red text-white p-8 rounded-2xl shadow-2xl max-w-xs">
                <p className="text-3xl font-black mb-1">30+</p>
                <p className="text-xs font-bold uppercase tracking-widest">Years of Dedicated Leadership</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Founder's Message</span>
              <h2 className="text-4xl md:text-5xl font-black text-black mb-8 leading-tight">
                Empowering Minds, <br /><span className="text-brand-red underline decoration-4 underline-offset-8">Shaping Destiny</span>
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  At Pak Talent Academy, we believe every child is a potential talent waiting to be nurtured. Our journey began in 1993 with a single vision: to provide quality education that is both accessible and transformative.
                </p>
                <p className="italic font-medium border-l-4 border-brand-red pl-6 py-2">
                  "Our success isn't just measured by grades, but by the character and technical competence our graduates carry into the professional world."
                </p>
                <p>
                  Through years of dedication, we have established ourselves as a premier institution in North Karachi, consistently producing top results across BSEK, Ziauddin, and SBTE boards.
                </p>
              </div>
              <div className="mt-10 pt-10 border-t border-gray-100 flex items-center gap-4">
                <div>
                  <h4 className="text-xl font-bold">Sir Syed Sohail Ahmed</h4>
                  <p className="text-gray-500 font-medium">Founder & Principal</p>
                </div>
                {/* <div className="ml-a
                   <img src="/images/parents_d" alt="Signature" className="opacity-70 grayscale" />
                </div> */}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Campus Life / Academics Highlight */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Our Academic Pathways</span>
            <h2 className="text-4xl md:text-5xl font-black text-black mb-6">Designed for Excellence</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Discover our specialized streams tailored to lead you toward a successful career in your chosen field.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ACADEMIC_DATA.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className="h-64 relative overflow-hidden group">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-red shadow-sm">
                    {item.board.split(' ')[0]} Board
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 flex-grow">{item.description}</p>
                  <ul className="space-y-3 mb-8">
                    {item.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center text-sm font-semibold text-gray-700">
                        <i className="fa-solid fa-circle-check text-brand-red mr-3"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/academics" 
                    className="mt-auto group flex items-center justify-between w-full py-3 px-6 rounded-xl border-2 border-brand-red text-brand-red font-bold uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all"
                  >
                    View Details
                    <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-red relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/pattern/1920/1080" className="w-full h-full object-cover grayscale invert" alt="" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Ready to Start Your Journey?</h2>
          <p className="text-white/80 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">Admissions for Session {new Date().getFullYear()}-{new Date().getFullYear()+1} are now open. Secure your seat today!</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/admissions" className="px-12 py-5 bg-white text-brand-red font-black rounded-full uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-2xl transform hover:scale-105 active:scale-95">
              Apply For Admission
            </Link>
            <Link to="/contact" className="px-12 py-5 bg-transparent border-2 border-white text-white font-black rounded-full uppercase tracking-widest hover:bg-white hover:text-brand-red transition-all shadow-2xl transform hover:scale-105 active:scale-95">
              Contact Campus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
