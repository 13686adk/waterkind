import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { GetInvolved } from '../components/GetInvolved';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
export function ContactPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] font-inter">
      <Navbar />
      <main className="pt-20">
        {/* Page Hero */}
        <section className="bg-[#1a1a1a] text-white py-20 relative overflow-hidden">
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

              Contact Us
            </motion.h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We'd love to hear from you. Reach out for partnerships,
              volunteering, or general inquiries.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#8B1A1A] font-playfair mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="p-3 bg-[#F0A500]/10 rounded-full text-[#F0A500] mr-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email Us</h3>
                    <p className="text-gray-600">hello@binarify.org</p>
                    <p className="text-gray-600">partnerships@binarify.org</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-3 bg-[#2E7D32]/10 rounded-full text-[#2E7D32] mr-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Call Us</h3>
                    <p className="text-gray-600">+234 123 456 7890</p>
                    <p className="text-gray-600">Mon-Fri, 9am - 5pm</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-3 bg-[#C41E3A]/10 rounded-full text-[#C41E3A] mr-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Visit Us</h3>
                    <p className="text-gray-600">123 Community Lane</p>
                    <p className="text-gray-600">Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#8B1A1A] mb-6 font-playfair">
                Send a Message
              </h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F0A500] focus:border-transparent outline-none" />

                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F0A500] focus:border-transparent outline-none" />

                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F0A500] focus:border-transparent outline-none" />

                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F0A500] focus:border-transparent outline-none">
                  </textarea>
                </div>
                <button
                  type="button"
                  className="w-full bg-[#8B1A1A] text-white py-3 rounded-lg font-medium hover:bg-[#701515] transition-colors">

                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        <GetInvolved />
      </main>
      <Footer />
    </div>);

}