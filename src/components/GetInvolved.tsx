import React from 'react';
import { ArrowRight, Heart, Users } from 'lucide-react';
export function GetInvolved() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f0ede8] rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Content */}
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-bold text-[#8B1A1A] mb-6 font-playfair">
                Be Part of the Change
              </h2>
              <p className="text-lg text-gray-700 mb-10 leading-relaxed">
                Whether you donate, volunteer, or partner with us — your support
                transforms lives. Join us in building a brighter future for
                African youth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-[#F0A500] rounded-full hover:bg-[#D4920A] transition-all shadow-lg shadow-yellow-500/20">

                  Donate Now
                  <Heart className="ml-2 w-5 h-5 fill-current" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-[#8B1A1A] bg-transparent border-2 border-[#8B1A1A] rounded-full hover:bg-[#8B1A1A] hover:text-white transition-all">

                  Volunteer
                  <Users className="ml-2 w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right Decorative/Image */}
            <div className="relative bg-[#8B1A1A] min-h-[300px] lg:min-h-full flex items-center justify-center p-10 overflow-hidden">
              {/* Abstract shapes */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0A500] rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2E7D32] rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

              <div className="relative z-10 text-center">
                <div className="inline-block p-4 rounded-full bg-white/10 backdrop-blur-md mb-6 border border-white/20">
                  <Heart className="w-12 h-12 text-[#F0A500] fill-current" />
                </div>
                <h3 className="text-2xl font-bold text-white font-playfair mb-2">
                  Every Contribution Matters
                </h3>
                <p className="text-gray-300 max-w-xs mx-auto">
                  Your support directly funds our training programs, health
                  initiatives, and advocacy work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}