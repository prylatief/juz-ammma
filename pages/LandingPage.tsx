
import React from 'react';
import Hero from '../components/landing/Hero';
import About from '../components/landing/About';
import Programs from '../components/landing/Programs';
import Extracurriculars from '../components/landing/Extracurriculars';
import Gallery from '../components/landing/Gallery';
import Testimonials from '../components/landing/Testimonials';
import Registration from '../components/landing/Registration';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="font-sans text-slate-800 bg-white">
      <Hero />
      <main>
        <About />
        <Programs />
        <Extracurriculars />
        <Gallery />
        <Testimonials />
        <Registration />
      </main>
      <Footer />
    </div>
  );
}
