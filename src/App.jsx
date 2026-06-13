import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import CyberCore3D from './components/CyberCore3D';
import ScheduleSection from './components/ScheduleSection';
import SpeakersSection from './components/SpeakersSection';
import BadgeCustomizer from './components/BadgeCustomizer';
import { ArrowDown, Brain, ShieldAlert, Cpu, Network, Orbit } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const scrollProgress = useRef(0);

  // Track window scroll percentage
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        // Normalize scroll progress to [0, 1]
        scrollProgress.current = window.scrollY / docHeight;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to capture initial scroll if browser remembers position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToNextSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Boot Loading Screen */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <>
          {/* Cybernetic grid overlay & ambient camera glow */}
          <div className="cyber-grid-overlay"></div>
          <div className="cyber-radial-glow"></div>

          {/* Sticky glassmorphic navbar */}
          <Navbar />

          {/* Interactive 3D WebGL Canvas Layer in background */}
          <CyberCore3D scrollProgress={scrollProgress} />

          {/* Foreground Scrollable Content */}
          <main className="content-wrapper">
            
            {/* HERO SECTION */}
            <section className="scroll-section hero-section" id="hero-section">
              <div className="hero-text-content">
                <span className="hero-alert">
                  <ShieldAlert size={14} className="text-neon-pink" />
                  <span>DECRYPTION SUCCESSFUL // HOST ACTIVE</span>
                </span>
                <h1 className="glitch-text hero-title" data-text="NEXUS-2026">
                  NEXUS 2026
                </h1>
                <h2 className="hero-subtitle">
                  Asia's Largest Science & Technology Festival
                  <span className="text-neon-cyan"> | IIT BOMBAY</span>
                </h2>
                <p className="hero-description">
                  Immerse yourself in the cybernetic core of modern engineering. Connect with world leaders, 
                  clash in high-octane robotics arenas, and unlock virtual identities in the nexus.
                </p>
                <div className="hero-actions">
                  <button 
                    onClick={() => scrollToNextSection('tracks-section')} 
                    className="cyber-btn"
                  >
                    Enter Nexus Core
                  </button>
                  <button 
                    onClick={() => scrollToNextSection('badge-section')} 
                    className="cyber-btn pink"
                  >
                    Generate pass
                  </button>
                </div>
              </div>

              <div className="scroll-indicator" onClick={() => scrollToNextSection('tracks-section')}>
                <span>SCROLL DOWN</span>
                <ArrowDown size={14} className="arrow-bounce" />
              </div>
            </section>

            {/* TRACKS / CATEGORIES SECTION */}
            <section className="scroll-section" id="tracks-section">
              <div className="tech-header">
                <span className="section-tag">Core Disciplines</span>
                <h2>Innovation clusters</h2>
              </div>

              <div className="tracks-grid">
                
                {/* Track 1: AI & Robotics */}
                <div className="cyber-card track-card">
                  <div className="corner-bracket top-left"></div>
                  <div className="corner-bracket top-right"></div>
                  <div className="corner-bracket bottom-left"></div>
                  <div className="corner-bracket bottom-right"></div>
                  <div className="track-icon-box cyan-glow">
                    <Cpu size={24} className="text-neon-cyan" />
                  </div>
                  <h3>AI & Humanoids</h3>
                  <p>
                    Autonomous drone routing, edge learning frameworks, and reinforcement algorithms 
                    applied to humanoid combat engineering.
                  </p>
                  <span className="track-status text-neon-cyan">// ONLINE</span>
                </div>

                {/* Track 2: Quantum Computing */}
                <div className="cyber-card track-card pink-accent">
                  <div className="corner-bracket top-left"></div>
                  <div className="corner-bracket top-right"></div>
                  <div className="corner-bracket bottom-left"></div>
                  <div className="corner-bracket bottom-right"></div>
                  <div className="track-icon-box pink-glow">
                    <Orbit size={24} className="text-neon-pink" />
                  </div>
                  <h3>Quantum Systems</h3>
                  <p>
                    Programming sub-atomic circuits, error scaling nodes, and routing cryptographic 
                    keys using quantum entanglement.
                  </p>
                  <span className="track-status text-neon-pink">// INTEGRATED</span>
                </div>

                {/* Track 3: Bio-Intelligence */}
                <div className="cyber-card track-card purple-accent">
                  <div className="corner-bracket top-left"></div>
                  <div className="corner-bracket top-right"></div>
                  <div className="corner-bracket bottom-left"></div>
                  <div className="corner-bracket bottom-right"></div>
                  <div className="track-icon-box purple-glow">
                    <Brain size={24} className="text-neon-purple" />
                  </div>
                  <h3>Bio-Augmentation</h3>
                  <p>
                    Analyzing synaptic mapping signals, neural interfacing chips, and machine-muscle 
                    prosthetic response systems.
                  </p>
                  <span className="track-status text-neon-purple">// CONNECTED</span>
                </div>

                {/* Track 4: Aero-space */}
                <div className="cyber-card track-card">
                  <div className="corner-bracket top-left"></div>
                  <div className="corner-bracket top-right"></div>
                  <div className="corner-bracket bottom-left"></div>
                  <div className="corner-bracket bottom-right"></div>
                  <div className="track-icon-box cyan-glow">
                    <Network size={24} className="text-neon-cyan" />
                  </div>
                  <h3>Space avionics</h3>
                  <p>
                    Satellite payload deployment models, hyper-velocity reentry systems, and Mars 
                    colony environmental designs.
                  </p>
                  <span className="track-status text-neon-cyan">// STABLE</span>
                </div>

              </div>
            </section>

            {/* TIMELINE SECTION */}
            <ScheduleSection />

            {/* SPEAKERS LECTURES SECTION */}
            <SpeakersSection />

            {/* VIRTUAL BADGE GENERATOR SECTION */}
            <BadgeCustomizer />

            {/* FOOTER SECTION */}
            <footer className="cyber-footer">
              <div className="footer-line"></div>
              <div className="footer-content">
                <div className="footer-logo">
                  <span className="logo-main">TECHFEST 2026</span>
                  <span className="logo-sub">IIT BOMBAY // SCI-TECH CONCLAVE</span>
                </div>
                <div className="footer-links">
                  <a href="#hero-section" onClick={(e) => { e.preventDefault(); scrollToNextSection('hero-section'); }}>Back to Top</a>
                  <span>//</span>
                  <a href="https://techfest.org" target="_blank" rel="noreferrer">Official Site</a>
                </div>
                <div className="footer-credits">
                  Designed & Developed for Techfest IIT Bombay. All Systems Nominal.
                </div>
              </div>
            </footer>

          </main>
        </>
      )}

      {/* Styled css helper for Page Integration layouts */}
      <style>{`
        .hero-section {
          text-align: left;
          align-items: flex-start;
          height: 100vh;
        }

        .hero-text-content {
          max-width: 650px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          z-index: 10;
        }

        .hero-alert {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 0, 127, 0.08);
          border: 1px solid rgba(255, 0, 127, 0.2);
          border-radius: 4px;
          padding: 6px 12px;
          width: fit-content;
          font-family: monospace;
          font-size: 0.8rem;
          color: var(--neon-pink);
          letter-spacing: 0.05em;
          margin-bottom: 5px;
        }

        .hero-title {
          font-family: var(--font-title);
          font-size: 5.5rem;
          font-weight: 800;
          text-transform: uppercase;
          line-height: 0.95;
          letter-spacing: -0.04em;
          margin: 0;
          background: linear-gradient(135deg, var(--text-white) 40%, var(--text-muted));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-family: var(--font-title);
          font-size: 1.5rem;
          font-weight: 500;
          letter-spacing: 0.02em;
          color: var(--text-white);
          margin: 0;
        }

        .hero-description {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-top: 10px;
          margin-bottom: 25px;
        }

        .hero-actions {
          display: flex;
          gap: 20px;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 40px;
          left: 10%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-family: var(--font-title);
          font-size: 0.8rem;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          transition: var(--transition-fast);
          z-index: 10;
        }

        .scroll-indicator:hover {
          color: var(--neon-cyan);
          text-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
        }

        .arrow-bounce {
          animation: bounce 1.8s infinite ease-in-out;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }

        /* Tracks layout */
        .tracks-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          width: 100%;
          max-width: 1100px;
        }

        .track-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 250px;
          justify-content: center;
          padding: 30px;
        }

        .track-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 8px;
        }

        .track-icon-box.cyan-glow {
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.05);
        }

        .track-icon-box.pink-glow {
          box-shadow: 0 0 15px rgba(255, 0, 127, 0.05);
          border-color: rgba(255, 0, 127, 0.1);
        }

        .track-icon-box.purple-glow {
          box-shadow: 0 0 15px rgba(157, 0, 255, 0.05);
          border-color: rgba(157, 0, 255, 0.1);
        }

        .track-card h3 {
          font-family: var(--font-title);
          font-size: 1.4rem;
          font-weight: 600;
          color: var(--text-white);
        }

        .track-status {
          font-family: monospace;
          font-size: 0.8rem;
          margin-top: 10px;
          font-weight: 600;
        }

        /* Footer */
        .cyber-footer {
          width: 100%;
          padding: 60px 10% 40px 10%;
          background-color: var(--bg-darker);
          position: relative;
          box-sizing: border-box;
          z-index: 10;
        }

        .footer-line {
          height: 1px;
          width: 100%;
          background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink), transparent);
          margin-bottom: 45px;
          opacity: 0.4;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          text-align: center;
        }

        .footer-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .logo-main {
          font-family: var(--font-title);
          font-size: 1.4rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-white);
        }

        .logo-sub {
          font-family: var(--font-title);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .footer-links {
          display: flex;
          gap: 15px;
          font-family: var(--font-title);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-dark);
        }

        .footer-credits {
          font-size: 0.85rem;
          color: var(--text-dark);
        }

        @media (max-width: 900px) {
          .hero-title {
            font-size: 3.8rem;
          }
          .hero-subtitle {
            font-size: 1.25rem;
          }
          .hero-section {
            padding: 80px 5%;
          }
          .scroll-indicator {
            left: 5%;
          }
          .tracks-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
          }
          .track-card {
            height: auto;
            padding: 25px;
          }
        }
      `}</style>
    </>
  );
}
