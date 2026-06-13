import React from 'react';
import { Globe, Cpu, Atom, Globe2 } from 'lucide-react';

const Github = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
);

const Linkedin = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function SpeakersSection() {
  const speakers = [
    {
      id: 1,
      name: 'Dr. Evelyn Vance',
      role: 'Director of Alignment Research, OpenAI',
      topic: 'Lecture: The Threshold of AGI',
      image: '/speaker_female.png',
      tag: 'AI & Neural Systems',
      color: 'cyan',
      icon: Cpu,
      bio: 'Evelyn leads cognitive safety modeling and LLM reinforcement structures, focusing on scalable agentic alignment.',
      social: { linkedin: '#', github: '#', web: '#' }
    },
    {
      id: 2,
      name: 'Prof. Marcus Chen',
      role: 'Principal Investigator, IBM Quantum',
      topic: 'Lecture: Quantum Encryption Keys',
      image: '/speaker_male.png',
      tag: 'Quantum Physics',
      color: 'pink',
      icon: Atom,
      bio: 'Marcus designed IBM\'s latest 1121-qubit processor framework and specializes in topological error correction codes.',
      social: { linkedin: '#', github: '#', web: '#' }
    },
    {
      id: 3,
      name: 'Dr. Sarah Al-Jamil',
      role: 'Chief Avionics Architect, Galactic Labs',
      topic: 'Panel: Lunar Flight Infrastructures',
      image: '', // Stylized avatar for third speaker
      tag: 'Astro-Engineering',
      color: 'purple',
      icon: Globe2,
      bio: 'Sarah leads thermal insulation research for lunar descent stages and manages interplanetary orbital mechanics.',
      social: { linkedin: '#', github: '#', web: '#' }
    }
  ];

  return (
    <section className="scroll-section" id="speakers-section">
      <div className="tech-header">
        <span className="section-tag">Keynote Lectures</span>
        <h2>Distinguished Speakers</h2>
      </div>

      <div className="speakers-grid">
        {speakers.map((speaker) => {
          const IconComponent = speaker.icon;
          return (
            <div 
              key={speaker.id} 
              className={`cyber-card speaker-card ${speaker.color}-accent`}
            >
              <div className="corner-bracket top-left"></div>
              <div className="corner-bracket top-right"></div>
              <div className="corner-bracket bottom-left"></div>
              <div className="corner-bracket bottom-right"></div>

              {/* Speaker Image Container with cyberpunk overlays */}
              <div className="speaker-image-container">
                {speaker.image ? (
                  <img 
                    src={speaker.image} 
                    alt={speaker.name} 
                    className="speaker-photo"
                  />
                ) : (
                  // Custom stylized SVG avatar for the third speaker
                  <div className="speaker-avatar-fallback">
                    <IconComponent size={48} className={`fallback-icon text-neon-${speaker.color}`} />
                  </div>
                )}
                
                {/* Glowing Overlay lines */}
                <div className="speaker-scanline"></div>
                <div className="speaker-img-glow"></div>
                
                {/* Topic Tag */}
                <span className={`speaker-tag ${speaker.color}`}>
                  <IconComponent size={11} />
                  <span>{speaker.tag}</span>
                </span>
              </div>

              <div className="speaker-details">
                <h3 className="speaker-name">{speaker.name}</h3>
                <span className="speaker-role">{speaker.role}</span>
                <div className="speaker-topic-box">
                  <span className="topic-label">Scheduled Topic:</span>
                  <span className={`topic-title text-neon-${speaker.color}`}>{speaker.topic}</span>
                </div>
                <p className="speaker-bio">{speaker.bio}</p>
              </div>

              {/* Social nodes */}
              <div className="speaker-socials">
                <a href={speaker.social.linkedin} aria-label="LinkedIn" className="social-icon-btn">
                  <Linkedin size={16} />
                </a>
                <a href={speaker.social.github} aria-label="GitHub" className="social-icon-btn">
                  <Github size={16} />
                </a>
                <a href={speaker.social.web} aria-label="Website" className="social-icon-btn">
                  <Globe size={16} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .speakers-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 30px;
          width: 100%;
          max-width: 1100px;
        }

        .speaker-card {
          display: flex;
          flex-direction: column;
          height: 520px;
          justify-content: space-between;
          padding: 20px;
        }

        .speaker-image-container {
          position: relative;
          width: 100%;
          height: 220px;
          border-radius: 8px;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .speaker-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-smooth);
        }

        .speaker-card:hover .speaker-photo {
          transform: scale(1.05);
        }

        .speaker-avatar-fallback {
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, rgba(157, 0, 255, 0.15) 0%, transparent 70%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .fallback-icon {
          filter: drop-shadow(0 0 10px currentColor);
          animation: spinAvatar 12s linear infinite;
        }

        @keyframes spinAvatar {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .speaker-scanline {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%, 
            rgba(0, 0, 0, 0.25) 50%
          ), linear-gradient(
            90deg, 
            rgba(255, 0, 0, 0.06), 
            rgba(0, 255, 0, 0.02), 
            rgba(0, 0, 255, 0.06)
          );
          background-size: 100% 4px, 6px 100%;
          pointer-events: none;
          z-index: 2;
        }

        .speaker-img-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.8);
          pointer-events: none;
          z-index: 3;
        }

        .speaker-tag {
          position: absolute;
          top: 10px;
          right: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-title);
          font-size: 0.7rem;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 4px 10px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 4;
        }

        .speaker-tag.cyan { background: rgba(0, 240, 255, 0.15); color: var(--neon-cyan); border-color: rgba(0, 240, 255, 0.3); }
        .speaker-tag.pink { background: rgba(255, 0, 127, 0.15); color: var(--neon-pink); border-color: rgba(255, 0, 127, 0.3); }
        .speaker-tag.purple { background: rgba(157, 0, 255, 0.15); color: var(--neon-purple); border-color: rgba(157, 0, 255, 0.3); }

        .speaker-details {
          margin-top: 15px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .speaker-name {
          font-family: var(--font-title);
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 2px;
          color: var(--text-white);
        }

        .speaker-role {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 12px;
          display: block;
        }

        .speaker-topic-box {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 4px;
          padding: 8px 12px;
          margin-bottom: 12px;
          font-size: 0.85rem;
        }

        .topic-label {
          color: var(--text-dark);
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          margin-bottom: 2px;
        }

        .topic-title {
          font-weight: 600;
          font-family: var(--font-title);
        }

        .speaker-bio {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 15px;
          flex-grow: 1;
        }

        .speaker-socials {
          display: flex;
          gap: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          padding-top: 15px;
        }

        .social-icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(255, 255, 255, 0.01);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }

        .social-icon-btn:hover {
          color: var(--neon-cyan);
          border-color: var(--neon-cyan);
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
        }

        .pink-accent .social-icon-btn:hover {
          color: var(--neon-pink);
          border-color: var(--neon-pink);
          box-shadow: 0 0 10px rgba(255, 0, 127, 0.2);
        }

        .purple-accent .social-icon-btn:hover {
          color: var(--neon-purple);
          border-color: var(--neon-purple);
          box-shadow: 0 0 10px rgba(157, 0, 255, 0.2);
        }

        @media (max-width: 900px) {
          .speakers-grid {
            grid-template-columns: 1fr;
            max-width: 450px;
            margin: 0 auto;
          }
          .speaker-card {
            height: auto;
            min-height: 480px;
          }
        }
      `}</style>
    </section>
  );
}
