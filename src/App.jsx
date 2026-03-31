import React, { useEffect, Suspense } from 'react';
import './index.css';
import { Heart, Stars, Calendar, Video, Clock, MapPin, CameraOff, Camera, ArrowDown } from 'lucide-react';
import { motion, useScroll, useSpring, useInView } from 'framer-motion';
import DualTimeline from './components/DualTimeline';
import VirtualDate from './components/VirtualDate';
import FirstDateApology from './components/FirstDateApology';
import TravelRoute from './components/TravelRoute';
import PhotoGallery from './components/PhotoGallery';
import Antigravity from './components/Antigravity';

// Import personal photos
import heroImg from './imgs/us.jpeg';
import kiraImg from './imgs/kira.jpeg';
import poojanImg from './imgs/poojan.jpeg';

const Section = ({ children, id, title, className }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id={id} className={className} ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </motion.div>
    </section>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="app">
      <Suspense fallback={null}>
        <Antigravity color="#4cc9f0" count={150} speed={0.8} />
      </Suspense>

      <motion.div className="progress-bar" style={{ scaleX }} />

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="glass-card hero-content"
          style={{ border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <h1 style={{ fontSize: '4.5rem', lineHeight: 1, marginBottom: '1.5rem' }}>To My Dearest Kira...</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            You proposed to me, and I said yes. But I couldn't let you have all the fun. This is my way of saying I love you, and I'm here for a lifetime of us.
          </p>
          {/* Hero Photo Integration */}
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            style={{ margin: '2.5rem 0', position: 'relative', display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative' }}>
              <img 
                src={heroImg} 
                alt="Us" 
                style={{ 
                  width: '240px', 
                  height: '240px', 
                  borderRadius: '30px', 
                  objectFit: 'cover', 
                  border: '2px solid var(--accent)',
                  boxShadow: '0 0 30px rgba(244, 114, 182, 0.4)'
                }} 
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                style={{ position: 'absolute', bottom: '-15px', right: '-15px' }}
              >
                <Heart size={40} color="var(--accent)" fill="var(--accent)" />
              </motion.div>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown size={32} color="var(--primary)" />
          </motion.div>
        </motion.div>
      </section>

      {/* Story Timeline */}
      <Section id="story" title="Our Parallel Lives">
        <DualTimeline />
      </Section>

      {/* Virtual Date Section */}
      <Section id="virtual-date" title="Our First Connection">
        <VirtualDate />
      </Section>

      {/* First Physical Date & Apology */}
      <Section id="first-date" title="The First Time I Saw You">
        <FirstDateApology />
      </Section>

      <Section id="travel-route" title="Our First Date Journey">
        <TravelRoute />
      </Section>

      {/* Photo Gallery */}
      <Section id="gallery" title="Moments of Us">
        <PhotoGallery />
      </Section>

      {/* Final Proposal */}
      <section className="final-proposal">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card proposal-card"
        >
          <h2 style={{ fontSize: '3.5rem' }}>I promise to never let work get in the way again.</h2>
          <p>Krishi, will you be the only person I spend my rest of the life?</p>
          <div className="btn-group">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="btn-romantic"
            >
              YES, A MILLION TIMES!
            </motion.button>
          </div>
        </motion.div>
      </section>

      <footer className="footer">
        <p>Made with ❤️ by Your One and Only</p>
      </footer>

      {/* Floating Elements Background */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="floating-heart"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 0.5 + 0.5,
            opacity: 0.1
          }}
          animate={{
            y: [null, -100, 100],
            rotate: [0, 360]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Heart size={24} color="#ffb3c1" fill="#ffccd5" />
        </motion.div>
      ))}
    </div>
  );
}

export default App;
