import React from 'react';
import { motion } from 'framer-motion';

// Import Gallery Photos
import f1Img from '../imgs/f1.jpeg';
import batmanImg from '../imgs/batman.jpeg';
import spidermanImg from '../imgs/spider.jpeg';
import hpImg from '../imgs/harrypotter.jpeg';
import firstDateImg from '../imgs/firstoffile date.jpeg';
import normalImg from '../imgs/normal1.jpeg';

const images = [
  { id: 1, title: "Our Childhood (VVM Days)", image: f1Img },
  { id: 2, title: "Batman Moods", image: batmanImg },
  { id: 3, title: "Your Spidey Sense", image: spidermanImg },
  { id: 4, title: "The Magic of HP", image: hpImg },
  { id: 5, title: "That Special Date", image: firstDateImg },
  { id: 6, title: "Simply Beautiful", image: normalImg },
];

const PhotoGallery = () => {
  return (
    <div className="gallery-grid">
      {images.map((img, index) => (
        <motion.div
          key={img.id}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
          className="photo-card glass-card"
        >
          <div className="photo-placeholder">
            <img src={img.image} alt={img.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="photo-overlay">
            <p>Click to add your memory</p>
          </div>
        </motion.div>
      ))}

      <style dangerouslySetInnerHTML={{
        __html: `
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
          width: 100%;
          padding: 20px;
        }
        .photo-card {
          aspect-ratio: 1 / 1;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          border-radius: 24px;
          transition: transform 0.3s ease;
        }
        .photo-card:hover {
          transform: translateY(-10px);
        }
        .photo-placeholder {
          width: 100%;
          height: 100%;
          background: rgba(129, 140, 248, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .img-sim {
          text-align: center;
          color: var(--primary-light);
        }
        .img-sim span {
          display: block;
          font-weight: 700;
          font-size: 1.2rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .img-sim p {
          font-size: 0.85rem;
          margin-top: 5px;
          opacity: 0.8;
        }
        .photo-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(transparent, rgba(255, 77, 109, 0.4));
          padding: 20px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .photo-card:hover .photo-overlay {
          opacity: 1;
        }
        .photo-overlay p {
          color: white;
          font-size: 0.9rem;
          font-weight: 600;
          text-align: center;
        }
      `}} />
    </div>
  );
};

export default PhotoGallery;
