import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Layers, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#faf9f7]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}
            className="lg:col-span-7 flex flex-col justify-center">

            <div className="inline-flex items-center gap-2 mb-6">
              <span className="h-px w-8 bg-[#F0A500]"></span>
              <span className="text-sm font-semibold tracking-wider uppercase text-[#8B1A1A]">
                Binarify Community Outreach • Est. 2024
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#8B1A1A] leading-[1.1] mb-6 font-playfair">
              Empowering Youth. <br />
              <span className="text-[#F0A500]">Transforming</span> Communities.
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              We bridge the digital divide, champion health dignity, and build
              safe spaces for young people across Africa to thrive and lead.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/programs"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-[#F0A500] rounded-full hover:bg-[#D4920A] transition-all shadow-lg shadow-yellow-500/20 group">

                Explore Our Programs
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/impact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-[#8B1A1A] bg-transparent border-2 border-[#8B1A1A] rounded-full hover:bg-[#8B1A1A] hover:text-white transition-all">

                Our Impact
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-8">
              <div>
                <div className="flex items-center gap-2 mb-1 text-[#F0A500]">
                  <Users className="w-5 h-5" />
                  <span className="font-bold text-xl">500+</span>
                </div>
                <p className="text-sm text-gray-600">Youth Trained</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1 text-[#2E7D32]">
                  <Layers className="w-5 h-5" />
                  <span className="font-bold text-xl">3</span>
                </div>
                <p className="text-sm text-gray-600">Core Pillars</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1 text-[#8B1A1A]">
                  <MapPin className="w-5 h-5" />
                  <span className="font-bold text-xl">12+</span>
                </div>
                <p className="text-sm text-gray-600">Communities</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: 'easeOut'
            }}
            className="lg:col-span-5 relative">

            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
              <img
                src="/image.png"
                alt="Youth empowerment in action"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />


              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg z-20 border-l-4 border-[#F0A500]">
                <span className="text-xs font-bold text-[#F0A500] uppercase tracking-wider mb-1 block">
                  Featured Program
                </span>
                <h3 className="text-xl font-bold text-[#8B1A1A] font-playfair mb-2">
                  Digital Skills Initiative
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  Equipping the next generation with coding, design, and AI
                  literacy skills.
                </p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#F0A500]/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#2E7D32]/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>);

}