import { motion, useScroll, useSpring } from 'framer-motion';
import { MapPin, Pickaxe, Coffee, ShoppingBag, School, Home, Store, HelpCircle } from 'lucide-react';

// Import Route Photos
import sakarImg from '../imgs/sakar society.jpg';
import mandirImg from '../imgs/mandir.webp';
import chetakImg from '../imgs/chetak samosa.jpg';
import madhviImg from '../imgs/madhvi.jpg';
import diyImg from '../imgs/DIY.jpg';
import nearChetakImg from '../imgs/near_chetak.jpg';
import vidyaImg from '../imgs/vidyamnadir.jpg'; // Building photo as requested
import becharpuraImg from '../imgs/becharpura.avif';

const routeEvents = [
  {
    id: 1,
    location: "Sakar Society",
    description: "Where it all began. I picked you up from your place, both of us a little nervous and excited.",
    icon: <Home size={24} />,
    type: "start",
    image: sakarImg,
    objectPosition: "center"
  },
  {
    id: 2,
    location: "Hanuman Dada Mandir",
    description: "Seeking blessings for our first real day together.",
    icon: <MapPin size={24} />,
    type: "visit",
    image: mandirImg,
    objectPosition: "center"
  },
  {
    id: 3,
    location: "Chetak Samosa",
    description: "The plan was simple: Samosas! But nature had other plans and the shop was closed.",
    icon: <Store size={24} />,
    type: "fail",
    image: chetakImg,
    objectPosition: "center"
  },
  {
    id: 4,
    location: "Madhavi",
    description: "Quick change of plans! We headed to Madhavi instead. Every detour is an adventure with you.",
    icon: <Coffee size={24} />,
    type: "visit",
    image: madhviImg,
    objectPosition: "center"
  },
  {
    id: 5,
    location: "Mr. DIY",
    description: "Walking through the aisles, just talking and enjoying the mundane moments that felt special.",
    icon: <ShoppingBag size={24} />,
    type: "visit",
    image: diyImg,
    objectPosition: "center"
  },
  {
    id: 6,
    location: "Near Chetak Samosa",
    description: "Went back to a spot nearby where we had been before. Familiarity in a new relationship.",
    icon: <Store size={24} />,
    type: "visit",
    image: nearChetakImg,
    objectPosition: "center"
  },
  {
    id: 7,
    location: "Vidyamandir School",
    description: "Our old school. We couldn't enter, but sitting next to each other outside and talking felt like we were back in time, yet in a whole new world together.",
    icon: <School size={24} />,
    type: "special",
    image: vidyaImg,
    objectPosition: "center" // Building photo looks better centered
  },
  {
    id: 8,
    location: "Becharpura",
    description: "The end of our first date. Dropping you back home, already wishing the day hadn't ended.",
    icon: <Home size={24} />,
    type: "end",
    image: becharpuraImg,
    objectPosition: "center"
  }
];

const TravelRoute = () => {
  return (
    <div className="route-container">
      <div className="route-path-line"></div>
      
      {routeEvents.map((event, index) => (
        <motion.div 
          key={event.id}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className={`route-item ${index % 2 === 0 ? 'left' : 'right'}`}
        >
          <div className="route-dot">
            {event.icon}
          </div>
          
          <div className="route-card glass-card">
            <div className="route-photo-placeholder">
              <img 
                src={event.image} 
                alt={event.location} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  objectPosition: event.objectPosition || 'center' 
                }} 
              />
            </div>
            <div className="route-text">
              <h3>{event.location}</h3>
              <p>{event.description}</p>
            </div>
          </div>
        </motion.div>
      ))}

      <style dangerouslySetInnerHTML={{ __html: `
        .route-container {
          position: relative;
          width: 100%;
          max-width: 1000px;
          margin: 4rem auto;
          padding: 2rem 0;
        }
        .route-path-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, var(--primary), var(--accent), var(--secondary));
          transform: translateX(-50%);
          z-index: 0;
        }
        .route-item {
          display: flex;
          align-items: center;
          width: 100%;
          margin-bottom: 5rem;
          position: relative;
          z-index: 1;
        }
        .route-item.left {
          flex-direction: row-reverse;
        }
        .route-dot {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 50px;
          height: 50px;
          background: var(--bg-midnight);
          border: 2px solid var(--accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent);
          box-shadow: 0 0 15px rgba(244, 114, 182, 0.3);
          z-index: 10;
        }
        .route-card {
          width: 42%;
          overflow: hidden;
          padding: 0 !important;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .route-photo-placeholder {
          width: 100%;
          height: 180px;
          background: rgba(129, 140, 248, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .photo-inner {
          text-align: center;
          color: var(--text-muted);
        }
        .photo-inner span {
          display: block;
          font-size: 0.8rem;
          margin-top: 0.5rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .pin-icon {
          opacity: 0.5;
        }
        .route-text {
          padding: 1.5rem;
        }
        .route-text h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: var(--text-light);
        }
        .route-text p {
          font-size: 0.95rem;
          line-height: 1.5;
          color: var(--text-muted);
        }
        
        @media (max-width: 768px) {
          .route-path-line {
            left: 30px;
          }
          .route-dot {
            left: 30px;
          }
          .route-item {
            flex-direction: row !important;
            padding-left: 70px;
          }
          .route-card {
            width: 100%;
          }
        }
      `}} />
    </div>
  );
};

export default TravelRoute;
