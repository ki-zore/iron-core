import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Plans from '../components/Plans';
import Trainers from '../components/Trainers';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="bg-background overflow-hidden">
      <Hero />
      <Features />
      <Plans />
      <Trainers />
      <Footer />
    </div>
  );
};

export default Home;
