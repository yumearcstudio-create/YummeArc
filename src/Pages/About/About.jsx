import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import ComissionForm from '../../Common/ComissionForm.jsx';
import HeroSection from './sections/HeroSection';
import Story from './sections/Story';
import MeetArtist from './sections/MeetArtist';
import Mission from './sections/Mission';
import CreativeProcess from './sections/CreativeProcess';
import CreativeBoundaries from './sections/CreativeBoundaries';
import CTAsection from './sections/CTAsection';

const About = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="ya-legacy w-full font-inter overflow-x-hidden">
      <MainNav />
      <ComissionForm />
      <main>
        <HeroSection />
        <Story />
        <MeetArtist />
        <Mission />
        <CreativeProcess />
        <CreativeBoundaries />
        <CTAsection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
