import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, GraduationCap as BTech, MapPin, Cake, Heart } from 'lucide-react';

const events = [
  {
    year: "7th & 8th Grade",
    his: "VVM Days",
    hers: "VVM Days",
    detail: "We were just classmates back then, lost in our own worlds.",
    icon: <GraduationCap />,
    merge: true
  },
  {
    year: "Stream Selection",
    his: "Science Stream",
    hers: "Commerce Stream",
    detail: "Choose our different paths. Science for me, Commerce for you.",
    icon: <BookOpen />,
    merge: false
  },
  {
    year: "College Life",
    his: "Gandhinagar (B.Tech)",
    hers: "Shifted to Vapi",
    detail: "Miles apart, building our futures in different cities.",
    icon: <MapPin />,
    merge: false
  },
  {
    year: "The Spark",
    merged: "Reconnected",
    detail: "6-7 years later, a simple birthday wish changed everything.",
    icon: <Cake />,
    merge: true
  },
  {
    year: "The Journey",
    merged: "Friends → Best Friends → Us",
    detail: "From long-lost classmates to being in a relationship. The most beautiful journey.",
    icon: <Heart color="#ff4d6d" fill="#ff4d6d" />,
    merge: true
  }
];

const DualTimeline = () => {
  return (
    <div className="timeline-container">
      <div className="timeline-line"></div>

      {events.map((event, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
          className="timeline-item"
        >
          {event.merge ? (
            <div className="timeline-content full-width glass-card" style={{ textAlign: 'center', width: '90%', margin: '0 auto' }}>
              <h3>{event.year}</h3>
              <p className="timeline-event-title">{event.merged || event.his}</p>
              <p className="timeline-event-desc">{event.detail}</p>
              <div className="timeline-dot">{event.icon}</div>
            </div>
          ) : (
            <>
              <div className="timeline-content glass-card his-side" style={{ border: '1px solid rgba(76, 201, 240, 0.2)' }}>
                <h4 style={{ color: '#4cc9f0' }}>Me</h4>
                <p>{event.his}</p>
              </div>
              <div className="timeline-dot" style={{ background: '#4cc9f0' }}>{event.icon}</div>
              <div className="timeline-content glass-card her-side" style={{ textAlign: 'right', border: '1px solid rgba(247, 37, 133, 0.2)' }}>
                <h4 style={{ color: '#f72585' }}>You (Krishi)</h4>
                <p>{event.hers}</p>
              </div>
            </>
          )}
        </motion.div>
      ))}

      <style dangerouslySetInnerHTML={{
        __html: `
        .full-width {
          position: relative;
        }
        .timeline-event-title {
          font-weight: 700;
          font-size: 1.2rem;
          margin: 0.5rem 0;
        }
        .timeline-event-desc {
          font-size: 0.95rem;
          opacity: 0.8;
        }
        .his-side h4, .her-side h4 {
           font-family: 'Outfit', sans-serif;
           font-weight: 600;
           font-size: 0.8rem;
           text-transform: uppercase;
           letter-spacing: 1px;
           margin-bottom: 0.5rem;
        }
        .timeline-dot svg {
          width: 14px;
          height: 14px;
          margin: 0 auto;
        }
        .timeline-dot {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}} />
    </div>
  );
};

export default DualTimeline;
