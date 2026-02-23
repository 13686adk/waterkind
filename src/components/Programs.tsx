import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, Heart, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
const programs = [
{
  id: 1,
  title: 'Digital Skills & Empowerment',
  description:
  'Bridging the digital skills gap with high-demand training in Data Analytics, AI Literacy, Web Development, UI/UX Design, and Digital Marketing.',
  icon: Laptop,
  color: '#F0A500',
  items: [
  'Core Technical Training',
  'Professional Development',
  'Employment Pathway'],

  delay: 0.1
},
{
  id: 2,
  title: 'Health & Menstrual Dignity',
  description:
  'Holistic reproductive health programs ensuring health issues never impede education or leadership for girls and women.',
  icon: Heart,
  color: '#2E7D32',
  items: ['MHM Education', 'WASH Facilities', 'PCOS & Fistula Awareness'],
  delay: 0.2
},
{
  id: 3,
  title: 'GBV & Advocacy',
  description:
  'Creating safe, inclusive environments by dismantling root causes of violence through education, survivor support, and policy advocacy.',
  icon: Shield,
  color: '#C41E3A',
  items: [
  'Sensitization Campaigns',
  'Survivor Safe Spaces',
  'Policy & Leadership'],

  delay: 0.3
}];

export function Programs() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-[#F0A500] font-semibold tracking-wider uppercase text-sm">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B1A1A] mt-3 mb-6 font-playfair">
            Our Community Programs
          </h2>
          <p className="text-lg text-gray-600">
            We focus on three core pillars designed to create sustainable,
            long-term impact in the lives of African youth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program) =>
          <motion.div
            key={program.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: program.delay
            }}
            className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            style={{
              borderTop: `4px solid ${program.color}`
            }}>

              <div
              className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300"
              style={{
                backgroundColor: `${program.color}15`,
                color: program.color
              }}>

                <program.icon className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-[#8B1A1A] mb-4 font-playfair group-hover:text-[#F0A500] transition-colors">
                {program.title}
              </h3>

              <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                {program.description}
              </p>

              <ul className="space-y-3 mb-8">
                {program.items.map((item, idx) =>
              <li
                key={idx}
                className="flex items-start text-sm text-gray-700">

                    <CheckCircle2
                  className="w-5 h-5 mr-3 flex-shrink-0"
                  style={{
                    color: program.color
                  }} />

                    <span>{item}</span>
                  </li>
              )}
              </ul>

              <a
              href="#"
              className="inline-flex items-center font-medium transition-colors mt-auto"
              style={{
                color: program.color
              }}>

                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}