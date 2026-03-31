import React from 'react';
import { motion } from 'framer-motion';
import { Video, Mic, Share, PhoneOff, MoreHorizontal, Layout } from 'lucide-react';

// Import Virtual Date photos
import femaleImg from '../imgs/virtualdate female.jpeg';
import maleImg from '../imgs/virtualdate male.jpeg';

const VirtualDate = () => {
  return (
    <div className="zoom-container glass-card">
      <div className="zoom-header">
        <div className="zoom-title">
          <span className="dot red"></span>
          <span>Our First Virtual Date - Zoom</span>
        </div>
        <div className="zoom-stats">
          <span>02:45:12</span>
        </div>
      </div>

      <div className="zoom-grid">
        {/* Real Virtual Date Photo - Him */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="zoom-video user-me"
        >
          <div className="video-placeholder">
            <img src={maleImg} alt="Poojan" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="name-tag">Him</div>
        </motion.div>

        {/* Real Virtual Date Photo - Krishi */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="zoom-video user-her"
        >
          <div className="video-placeholder her-bg">
            <img src={femaleImg} alt="Krishi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="name-tag">Krishi ❤️</div>
        </motion.div>
      </div>

      <div className="zoom-footer">
        <div className="zoom-controls">
          <div className="control-btn"><Mic size={18} /><span>Mute</span></div>
          <div className="control-btn"><Video size={18} /><span>Stop Video</span></div>
          <div className="control-btn"><Share size={18} /><span>Share Screen</span></div>
          <div className="control-btn"><MoreHorizontal size={18} /><span>More</span></div>
          <div className="control-btn end-call"><PhoneOff size={18} /><span>End</span></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .zoom-container {
          width: 90%;
          max-width: 900px;
          height: 500px;
          display: flex;
          flex-direction: column;
          background: #1a1a1a;
          color: white;
          padding: 0;
          overflow: hidden;
          margin: 2rem auto;
          box-shadow: 0 15px 35px rgba(0,0,0,0.4);
        }
        .zoom-header {
          padding: 12px 20px;
          background: #1e1b4b;
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          font-family: 'Space Grotesk', sans-serif;
        }
        .zoom-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          padding: 12px;
          background: #0f172a;
        }
        .zoom-video {
          background: #1e293b;
          border-radius: 12px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid transparent;
          overflow: hidden;
          aspect-ratio: 4 / 3;
        }
        .zoom-video:hover {
          border-color: #0e71eb;
        }
        .video-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .her-bg {
          background: #0f172a;
        }
        .name-tag {
          position: absolute;
          bottom: 10px;
          left: 10px;
          background: rgba(0,0,0,0.5);
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
        }
        .zoom-footer {
          padding: 15px;
          background: #2a2a2a;
          display: flex;
          justify-content: center;
        }
        .zoom-controls {
          display: flex;
          gap: 20px;
        }
        .control-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-size: 0.65rem;
          opacity: 0.8;
          cursor: pointer;
        }
        .control-btn:hover {
          opacity: 1;
        }
        .end-call {
          color: #ff4d4d;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
        }
        .red { background: #ff4d4d; }
      `}} />
    </div>
  );
};

export default VirtualDate;
