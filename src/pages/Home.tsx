import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Programs } from '../components/Programs';
import { ProgramJourney } from '../components/ProgramJourney';
import { ProgramGallery } from '../components/ProgramGallery';
import { ImpactStats } from '../components/ImpactStats';
import { Stories } from '../components/Stories';
import { GetInvolved } from '../components/GetInvolved';
import { Footer } from '../components/Footer';
export function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f7] font-inter">
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <ProgramJourney />
        <ProgramGallery />
        <ImpactStats />
        <Stories />
        <GetInvolved />
      </main>
      <Footer />
    </div>);

}