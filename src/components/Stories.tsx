import React from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
const stories = [
{
  quote:
  'The digital training changed my life. I now freelance as a web developer and support my family, something I never thought possible.',
  author: 'Amina',
  age: '22',
  location: 'Lagos',
  role: 'Digital Skills Graduate'
},
{
  quote:
  "Learning about menstrual health gave me confidence to stay in school. I no longer feel ashamed, and I'm teaching my friends too.",
  author: 'Fatima',
  age: '17',
  location: 'Kano',
  role: 'Student Beneficiary'
},
{
  quote:
  'The GBV program helped me find my voice and report abuse safely. Binarify gave me the courage to stand up for myself.',
  author: 'Grace',
  age: '19',
  location: 'Abuja',
  role: 'Community Advocate'
}];

export function Stories() {
  return (
    <section className="py-20 lg:py-28 bg-[#faf9f7]" id="stories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#F0A500] font-semibold tracking-wider uppercase text-sm">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B1A1A] mt-3 mb-6 font-playfair">
            Stories of Change
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real voices from the communities we serve, sharing how our programs
            have impacted their lives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) =>
          <motion.div
            key={index}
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
              delay: index * 0.1
            }}
            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 relative border border-gray-100">

              <Quote className="w-10 h-10 text-[#F0A500]/20 absolute top-6 right-6" />

              <div className="mb-6 relative z-10">
                <p className="text-lg text-gray-700 italic leading-relaxed">
                  "{story.quote}"
                </p>
              </div>

              <div className="flex items-center mt-auto pt-6 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#8B1A1A] text-white flex items-center justify-center font-bold font-playfair text-lg mr-4">
                  {story.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[#1a1a2e]">
                    {story.author}, {story.age}
                  </h4>
                  <p className="text-sm text-[#F0A500] font-medium">
                    {story.location} • {story.role}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}