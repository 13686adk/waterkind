import React from 'react';
import {
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight } from
'lucide-react';
import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="bg-[#8B1A1A] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div>
            <div className="mb-6">
              <img
                src="/BCO_Logo.png"
                alt="Binarify Community Outreach"
                className="h-14 w-auto brightness-0 invert" />

            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-sm">
              Empowering youth, transforming communities, and building a
              sustainable future through digital skills, health dignity, and
              advocacy.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#F0A500] transition-colors">

                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#F0A500] transition-colors">

                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#F0A500] transition-colors">

                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Programs Column */}
          <div>
            <h3 className="text-lg font-bold font-playfair mb-6 text-[#F0A500]">
              Our Programs
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/programs"
                  className="text-gray-400 hover:text-white transition-colors flex items-center group">

                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-[#F0A500]" />
                  Digital Skills & Empowerment
                </Link>
              </li>
              <li>
                <Link
                  to="/programs"
                  className="text-gray-400 hover:text-white transition-colors flex items-center group">

                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-[#F0A500]" />
                  Health & Menstrual Dignity
                </Link>
              </li>
              <li>
                <Link
                  to="/programs"
                  className="text-gray-400 hover:text-white transition-colors flex items-center group">

                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-[#F0A500]" />
                  GBV & Advocacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-lg font-bold font-playfair mb-6 text-[#F0A500]">
              Navigation
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-white transition-colors">

                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/impact"
                  className="text-gray-400 hover:text-white transition-colors">

                  Our Impact
                </Link>
              </li>
              <li>
                <Link
                  to="/stories"
                  className="text-gray-400 hover:text-white transition-colors">

                  Stories of Change
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors">

                  Get Involved
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors">

                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-bold font-playfair mb-6 text-[#F0A500]">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-400">
                <Mail className="w-5 h-5 mr-3 mt-1 text-[#F0A500] flex-shrink-0" />
                <span>hello@binarify.org</span>
              </li>
              <li className="flex items-start text-gray-400">
                <Phone className="w-5 h-5 mr-3 mt-1 text-[#F0A500] flex-shrink-0" />
                <span>+234 123 456 7890</span>
              </li>
              <li className="flex items-start text-gray-400">
                <MapPin className="w-5 h-5 mr-3 mt-1 text-[#F0A500] flex-shrink-0" />
                <span>Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2025 Binarify Community Outreach. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}