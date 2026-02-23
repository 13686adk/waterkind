import React, { useEffect, useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'About',
    path: '/about'
  },
  {
    name: 'Programs',
    path: '/programs'
  },
  {
    name: 'Impact',
    path: '/impact'
  },
  {
    name: 'Stories',
    path: '/stories'
  },
  {
    name: 'Contact',
    path: '/contact'
  }];

  const isActive = (path: string) => location.pathname === path;
  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-white/90 backdrop-blur-sm py-5'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img
                src="/BCO_Logo.png"
                alt="Binarify Community Outreach"
                className="h-12 w-auto" />

            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <Link
              key={link.name}
              to={link.path}
              className={`transition-colors font-medium text-sm ${isActive(link.path) ? 'text-[#F0A500] font-bold' : 'text-[#8B1A1A] hover:text-[#F0A500]'}`}>

                {link.name}
              </Link>
            )}
            <Link
              to="/contact"
              className="bg-[#F0A500] hover:bg-[#D4920A] text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-yellow-500/20 flex items-center gap-2">

              <span>Donate</span>
              <Heart className="w-4 h-4 fill-current" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#8B1A1A] p-2 focus:outline-none"
              aria-label="Toggle menu">

              {isOpen ?
              <X className="w-6 h-6" /> :

              <Menu className="w-6 h-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-t border-gray-100 overflow-hidden">

            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) =>
            <Link
              key={link.name}
              to={link.path}
              className={`block px-3 py-3 text-base font-medium rounded-md ${isActive(link.path) ? 'text-[#F0A500] bg-gray-50' : 'text-[#8B1A1A] hover:bg-gray-50 hover:text-[#F0A500]'}`}
              onClick={() => setIsOpen(false)}>

                  {link.name}
                </Link>
            )}
              <div className="pt-4">
                <Link
                to="/contact"
                className="block w-full text-center bg-[#F0A500] text-white px-6 py-3 rounded-full font-medium shadow-lg shadow-yellow-500/20"
                onClick={() => setIsOpen(false)}>

                  Donate Now
                </Link>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}