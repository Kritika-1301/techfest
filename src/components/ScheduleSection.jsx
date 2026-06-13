import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Zap } from 'lucide-react';

export default function ScheduleSection() {
  const [activeTab, setActiveTab] = useState('all');

  const events = [
    {
      id: 1,
      title: 'RoboWars: International Championship',
      category: 'competitions',
      time: '10:00 AM - 05:00 PM',
      day: 'Day 1 (Dec 26)',
      venue: 'Gymkhana Grounds, IIT Bombay',
      speakers: 'International Teams',
      color: 'pink',
      description: 'The flagship combat robotics tournament where machines clash for the ultimate title of RoboWars champion.'
    },
    {
      id: 2,
      title: 'Keynote: Artificial General Intelligence (AGI)',
      category: 'keynotes',
      time: '02:00 PM - 03:30 PM',
      day: 'Day 1 (Dec 26)',
      venue: 'Convocation Hall, IIT Bombay',
      speakers: 'Dr. Evelyn Vance, OpenAI Director',
      color: 'cyan',
      description: 'An insightful discussion exploring the threshold of AGI, alignment protocols, and cognitive computing futures.'
    },
    {
      id: 3,
      title: 'Workshop: Quantum Cryptography & Qubits',
      category: 'workshops',
      time: '11:00 AM - 02:00 PM',
      day: 'Day 2 (Dec 27)',
      venue: 'LCC Seminar Hall, IIT Bombay',
      speakers: 'IBM Quantum Team',
      color: 'purple',
      description: 'Hands-on laboratory writing quantum gates, testing encryption models, and routing secure qubit pathways.'
    },
    {
      id: 4,
      title: 'Competition: Nexus Hackathon (Web3 & AI)',
      category: 'competitions',
      time: '36 Hours (Starts Day 1)',
      day: 'Day 1 - Day 2',
      venue: 'IITB Sandbox Incubator',
      speakers: '400+ Developers',
      color: 'pink',
      description: 'Build decentralized AI nodes solving logistics, sustainability, and predictive models. Prize pool: $25,000.'
    },
    {
      id: 5,
      title: 'Keynote: Space Exploration & Colony Design',
      category: 'keynotes',
      time: '04:00 PM - 05:30 PM',
      day: 'Day 2 (Dec 27)',
      venue: 'Convocation Hall, IIT Bombay',
      speakers: 'NASA & ISRO Panelists',
      color: 'cyan',
      description: 'Reviewing rocket propulsion breakthroughs, lunar colonization architectures, and deep space payload missions.'
    },
    {
      id: 6,
      title: 'Workshop: Bio-Hybrid Neural Interfaces',
      category: 'workshops',
      time: '09:30 AM - 12:30 PM',
      day: 'Day 3 (Dec 28)',
      venue: 'BioTech Dept Lab, IIT Bombay',
      speakers: 'Neuralink Neuroscientists',
      color: 'purple',
      description: 'Exploring EEG signaling, signal conversion algorithms, and the ethical landscape of brain-computer interfacing.'
    }
  ];

  const filteredEvents = activeTab === 'all' 
    ? events 
    : events.filter(event => event.category === activeTab);

  return (
    <section className="scroll-section" id="schedule-section">
      <div className="tech-header">
        <span className="section-tag">Event Timeline</span>
        <h2>Schedule & Tech-Tracks</h2>
      </div>

      {/* Tabs selector */}
      <div className="schedule-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Activities
        </button>
        <button 
          className={`tab-btn ${activeTab === 'keynotes' ? 'active' : ''}`}
          onClick={() => setActiveTab('keynotes')}
        >
          Lectures
        </button>
        <button 
          className={`tab-btn ${activeTab === 'competitions' ? 'active' : ''}`}
          onClick={() => setActiveTab('competitions')}
        >
          Competitions
        </button>
        <button 
          className={`tab-btn ${activeTab === 'workshops' ? 'active' : ''}`}
          onClick={() => setActiveTab('workshops')}
        >
          Workshops
        </button>
      </div>

      {/* Schedule grid layout */}
      <div className="events-grid">
        {filteredEvents.map((event) => (
          <div 
            key={event.id} 
            className={`cyber-card event-card ${event.color}-accent`}
          >
            <div className="corner-bracket top-left"></div>
            <div className="corner-bracket top-right"></div>
            <div className="corner-bracket bottom-left"></div>
            <div className="corner-bracket bottom-right"></div>

            {/* Meta Tags */}
            <div className="event-meta">
              <span className={`event-category-tag ${event.color}`}>
                {event.category}
              </span>
              <div className="event-day">
                <Calendar size={13} />
                <span>{event.day}</span>
              </div>
            </div>

            <h3 className="event-title">{event.title}</h3>
            
            <div className="event-speaker-meta">
              <span>Hosted By: </span>
              <strong>{event.speakers}</strong>
            </div>

            <p className="event-desc">{event.description}</p>

            <div className="event-bottom">
              <div className="event-time-venue">
                <div className="meta-line">
                  <Clock size={13} className="text-neon-cyan" />
                  <span>{event.time}</span>
                </div>
                <div className="meta-line">
                  <MapPin size={13} className="text-neon-pink" />
                  <span>{event.venue}</span>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  const sect = document.getElementById('badge-section');
                  if (sect) sect.scrollIntoView({ behavior: 'smooth' });
                }} 
                className={`cyber-btn ${event.color === 'pink' ? 'pink' : event.color === 'purple' ? 'purple' : ''} event-register-btn`}
              >
                <Zap size={14} />
                Slot Pass
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .schedule-tabs {
          display: flex;
          gap: 15px;
          margin-bottom: 40px;
          background: rgba(255, 255, 255, 0.02);
          padding: 6px;
          border-radius: 30px;
          border: 1px solid rgba(0, 240, 255, 0.08);
          max-width: 600px;
          width: 100%;
          justify-content: space-around;
        }

        .tab-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          padding: 8px 24px;
          border-radius: 20px;
          font-family: var(--font-title);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: var(--transition-fast);
        }

        .tab-btn.active, .tab-btn:hover {
          background: rgba(0, 240, 255, 0.08);
          color: var(--neon-cyan);
          text-shadow: 0 0 8px rgba(0, 240, 255, 0.2);
        }

        .events-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          width: 100%;
          max-width: 1100px;
          min-height: 400px;
        }

        .event-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 320px;
        }

        .event-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .event-category-tag {
          font-family: var(--font-title);
          font-size: 0.75rem;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 2px 10px;
          border-radius: 4px;
          border: 1px solid transparent;
        }

        .event-category-tag.pink {
          border-color: rgba(255, 0, 127, 0.3);
          color: var(--neon-pink);
          background: rgba(255, 0, 127, 0.05);
        }

        .event-category-tag.cyan {
          border-color: rgba(0, 240, 255, 0.3);
          color: var(--neon-cyan);
          background: rgba(0, 240, 255, 0.05);
        }

        .event-category-tag.purple {
          border-color: rgba(157, 0, 255, 0.3);
          color: var(--neon-purple);
          background: rgba(157, 0, 255, 0.05);
        }

        .event-day {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .event-title {
          font-family: var(--font-title);
          font-size: 1.35rem;
          font-weight: 600;
          margin-bottom: 8px;
          color: var(--text-white);
        }

        .event-speaker-meta {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 15px;
        }
        
        .event-speaker-meta strong {
          color: var(--text-white);
        }

        .event-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .event-bottom {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          padding-top: 15px;
        }

        .event-time-venue {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .meta-line {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .event-register-btn {
          padding: 8px 18px;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
        }

        @media (max-width: 900px) {
          .events-grid {
            grid-template-columns: 1fr;
            max-width: 550px;
          }
          .event-card {
            height: auto;
            min-height: 280px;
          }
          .event-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          .event-register-btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
