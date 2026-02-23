import React from 'react';
import { motion } from 'framer-motion';
const stats = [
{
  value: '500+',
  label: 'Youth Trained',
  color: '#F0A500'
},
{
  value: '3',
  label: 'Core Programs',
  color: '#ffffff'
},
{
  value: '12+',
  label: 'Communities Reached',
  color: '#F0A500'
},
{
  value: '200+',
  label: 'Girls Supported',
  color: '#ffffff'
}];

export function ImpactStats() {
  return (
    <section
      id="impact"
      className="py-20 bg-[#8B1A1A] text-white overflow-hidden relative">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none">

          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-4">
            Real Impact, Real Numbers
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Measuring our success by the lives we touch and the communities we
            transform.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">

              <div
              className="text-5xl md:text-6xl font-bold font-playfair mb-2"
              style={{
                color: stat.color
              }}>

                {stat.value}
              </div>
              <div className="text-sm md:text-base font-medium tracking-wider uppercase text-gray-300">
                {stat.label}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}