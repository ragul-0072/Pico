import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import QrGenerator from './components/QrGenerator';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground'; 

function App() {
  return (
    <div className="app-layout">
      
      <Header />

      <ParticlesBackground /> 

      <motion.main 
        className="container main-content"
        style={{ position: 'relative', zIndex: 10 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="main-content-padding">
          <QrGenerator />
        </div>
      </motion.main>

      <Footer />
    </div>
  );
}

export default App;