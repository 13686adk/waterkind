import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ImpactStats } from '../components/ImpactStats';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
export function ImpactPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] font-inter">
      <Navbar />
      <main className="pt-20">
        {/* Page Hero */}
        <section className="bg-[#F0A500] text-white py-20 relative overflow-hidden">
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

              Our Impact
            </motion.h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Measuring the change we create in communities across Africa.
            </p>
          </div>
        </section>

        <ImpactStats />

        {/* Detailed Impact */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-[#8B1A1A] font-playfair mb-6">
                  Theory of Change
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  We believe that by equipping youth with digital skills,
                  ensuring their health dignity, and creating safe environments,
                  we can break cycles of poverty and inequality.
                </p>
                <ul className="space-y-4">
                  {[
                  'Economic Empowerment through Tech Skills',
                  'Improved Health Outcomes for Girls',
                  'Reduced Gender-Based Violence',
                  'Stronger Community Leadership'].
                  map((item, idx) =>
                  <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#2E7D32] mr-3" />
                      {item}
                    </li>
                  )}
                </ul>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-[#8B1A1A] mb-4 font-playfair">
                  2024 Goals
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span>Youth Trained</span>
                      <span className="text-[#F0A500]">75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#F0A500] h-2 rounded-full"
                        style={{
                          width: '75%'
                        }}>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span>Communities Reached</span>
                      <span className="text-[#2E7D32]">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#2E7D32] h-2 rounded-full"
                        style={{
                          width: '90%'
                        }}>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span>Safe Spaces Created</span>
                      <span className="text-[#C41E3A]">60%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#C41E3A] h-2 rounded-full"
                        style={{
                          width: '60%'
                        }}>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>);

}