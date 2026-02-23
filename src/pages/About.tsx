import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'framer-motion';
import { Users, Target, Heart } from 'lucide-react';
export function About() {
  return (
    <div className="min-h-screen bg-[#faf9f7] font-inter">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 bg-[#8B1A1A] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg
              className="h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none">

              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
          </div>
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

              About Binarify
            </motion.h1>
            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.1
              }}
              className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">

              We are a youth-led organization dedicated to bridging the digital
              divide, promoting health dignity, and advocating for safe,
              inclusive communities across Africa.
            </motion.p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#F0A500]/10 rounded-full text-[#F0A500]">
                      <Target className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#8B1A1A] font-playfair">
                      Our Mission
                    </h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    To empower African youth with digital skills, ensure
                    reproductive health dignity, and create safe spaces free
                    from gender-based violence, enabling them to thrive in a
                    global economy.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#2E7D32]/10 rounded-full text-[#2E7D32]">
                      <Heart className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#8B1A1A] font-playfair">
                      Our Vision
                    </h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    A future where every young person in Africa has equal access
                    to technology, healthcare, and safety, regardless of their
                    gender or background.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#F0A500] rounded-2xl transform rotate-3 opacity-20"></div>
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80"
                  alt="Team collaboration"
                  className="relative rounded-2xl shadow-xl w-full h-full object-cover aspect-[4/3]" />

              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-[#F0A500] font-semibold tracking-wider uppercase text-sm">
                Our Values
              </span>
              <h2 className="text-4xl font-bold text-[#8B1A1A] mt-2 font-playfair">
                What Drives Us
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
              {
                title: 'Inclusivity',
                desc: 'We believe in leaving no one behind, ensuring our programs reach the most marginalized communities.'
              },
              {
                title: 'Innovation',
                desc: 'We leverage technology and creative solutions to address age-old challenges in education and health.'
              },
              {
                title: 'Integrity',
                desc: 'We operate with transparency and accountability in all our partnerships and community engagements.'
              }].
              map((value, idx) =>
              <div key={idx} className="text-center p-6">
                  <h3 className="text-xl font-bold text-[#8B1A1A] mb-3 font-playfair">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.desc}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>);

}