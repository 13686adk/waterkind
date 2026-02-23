import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Stories } from '../components/Stories';
import { motion } from 'framer-motion';
export function StoriesPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] font-inter">
      <Navbar />
      <main className="pt-20">
        {/* Page Hero */}
        <section className="bg-[#C41E3A] text-white py-20 relative overflow-hidden">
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

              Stories of Change
            </motion.h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Real voices, real lives, and the transformative power of community
              support.
            </p>
          </div>
        </section>

        <Stories />

        {/* Submit Story CTA */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-[#8B1A1A] font-playfair mb-6">
              Have a Story to Share?
            </h2>
            <p className="text-gray-600 mb-8">
              If you've been impacted by our programs or want to share your
              journey, we'd love to hear from you. Your story can inspire
              others.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-[#8B1A1A] text-white rounded-full font-medium hover:bg-[#701515] transition-colors">

              Share Your Story
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>);

}