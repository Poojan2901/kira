import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Coffee, Star, CameraOff, Camera } from 'lucide-react';

const FirstDateApology = () => {
  return (
    <div className="apology-container glass-card">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="apology-content"
      >
        <div className="icon-group">
          <Coffee size={32} color="#ff4d6d" />
          <Heart size={32} color="#ff4d6d" fill="#ff4d6d" />
        </div>

        <h3>Saturday, Last Week</h3>
        <p className="apology-text">
          I've waited so long to see you, and when the moment finally came, I let my work steal our time.
          I am so sorry for not being fully present. I was there with you, but I wasn't *there* for you.
        </p>

        <div className="sentiment-box">
          <p>
            You told me you're camera shy, so
            I want you to know that your comfort is my priority nothing more than that, BEING NEXT TO YOU is the only memory I truly need to capture.
          </p>
        </div>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="promise-tag"
        >
          <Star size={16} fill="#ff4d6d" />
          <span>I promise: No work, just us, next time.</span>
          <Star size={16} fill="#ff4d6d" />
        </motion.div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .apology-container {
          padding: 3rem;
          max-width: 800px;
          margin: 2rem auto;
          text-align: center;
          background: var(--glass);
          border: 1px solid var(--glass-border);
          border-radius: 30px;
        }
        .apology-container h3 {
          margin: 1.5rem 0;
          font-size: 2.5rem;
          font-family: 'Space Grotesk', sans-serif;
          color: var(--text-light);
        }
        .apology-text {
          font-size: 1.25rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          color: var(--text-muted);
          font-weight: 400;
        }
        .sentiment-box {
          background: rgba(129, 140, 248, 0.1);
          backdrop-filter: blur(5px);
          padding: 2rem;
          border-radius: 20px;
          margin: 2.5rem 0;
          border-left: 6px solid var(--primary);
          text-align: left;
          font-size: 1.1rem;
          color: var(--text-dark);
          line-height: 1.7;
        }
        .subtle-note {
          font-size: 0.85rem;
          margin-top: 1rem;
          opacity: 0.7;
          font-style: italic;
        }
        .icon-group {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        .promise-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #ff4d6d;
          color: white;
          padding: 8px 20px;
          border-radius: 50px;
          font-weight: 600;
          margin-top: 1rem;
        }
      `}} />
    </div>
  );
};

export default FirstDateApology;
