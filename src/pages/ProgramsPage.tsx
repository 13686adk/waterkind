import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Programs } from '../components/Programs';
import { ProgramJourney } from '../components/ProgramJourney';
import { ProgramGallery } from '../components/ProgramGallery';
import { motion } from 'framer-motion';
export function ProgramsPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] font-inter">
      <Navbar />
      <main className="pt-20">
        {/* Page Hero */}
        <section className="bg-[#2E7D32] text-white py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.h1
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="text-5xl md:text-6xl font-bold font-playfair mb-6">

              Our Programs
            </motion.h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Comprehensive initiatives designed to transform lives through
              skills, health, and advocacy.
            </p>
          </div>
        </section>

        <Programs />
        <ProgramJourney />
        <ProgramGallery />
      </main>
      <Footer />
    </div>);

}