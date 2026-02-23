import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter } from 'lucide-react';
type Category = 'all' | 'digital' | 'health' | 'gbv';
type ImageItem = {
  id: number;
  src: string;
  category: Exclude<Category, 'all'>;
  title: string;
};
const images: ImageItem[] = [
{
  id: 1,
  src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80',
  category: 'digital',
  title: 'Tech Training Session'
},
{
  id: 2,
  src: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80',
  category: 'health',
  title: 'Community Health Outreach'
},
{
  id: 3,
  src: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=600&q=80',
  category: 'gbv',
  title: 'Women Empowerment Workshop'
},
{
  id: 4,
  src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80',
  category: 'digital',
  title: 'Coding Bootcamp'
},
{
  id: 5,
  src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80',
  category: 'health',
  title: 'School Education Program'
},
{
  id: 6,
  src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&q=80',
  category: 'gbv',
  title: 'Community Dialogue'
},
{
  id: 7,
  src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
  category: 'digital',
  title: 'Professional Mentorship'
},
{
  id: 8,
  src: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&q=80',
  category: 'health',
  title: 'Hygiene Kit Distribution'
},
{
  id: 9,
  src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80',
  category: 'gbv',
  title: 'Youth Advocacy Group'
}];

const categories: {
  id: Category;
  label: string;
}[] = [
{
  id: 'all',
  label: 'All Moments'
},
{
  id: 'digital',
  label: 'Digital Skills'
},
{
  id: 'health',
  label: 'Health & Dignity'
},
{
  id: 'gbv',
  label: 'GBV & Advocacy'
}];

export function ProgramGallery() {
  const [filter, setFilter] = useState<Category>('all');
  const filteredImages =
  filter === 'all' ? images : images.filter((img) => img.category === filter);
  return (
    <section className="py-20 lg:py-28 bg-[#faf9f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#F0A500] font-semibold tracking-wider uppercase text-sm">
              Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#8B1A1A] mt-3 mb-4 font-playfair">
              Programs in Action
            </h2>
            <p className="text-lg text-gray-600">
              A glimpse into the lives we touch and the communities we serve
              across our various initiatives.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) =>
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${filter === cat.id ? 'bg-[#8B1A1A] text-white border-[#8B1A1A] shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-[#8B1A1A] hover:text-[#8B1A1A]'}`}>

                {cat.label}
              </button>
            )}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">

          <AnimatePresence>
            {filteredImages.map((image) =>
            <motion.div
              layout
              key={image.id}
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                duration: 0.3
              }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">

                <img
                src={image.src}
                alt={image.title}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />


                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[#F0A500] text-xs font-bold uppercase tracking-wider mb-1">
                    {categories.find((c) => c.id === image.category)?.label}
                  </span>
                  <h3 className="text-white font-playfair font-bold text-lg">
                    {image.title}
                  </h3>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>);

}