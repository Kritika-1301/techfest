import React from 'react';
import { Cpu } from 'lucide-react';

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="cyber-navbar">
      <div className="nav-logo" onClick={() => scrollToSection('hero-section')}>
        <Cpu className="logo-icon text-neon-cyan animate-pulse" />
        <div className="logo-text">
          <span className="brand-primary">TECHFEST</span>
          <span className="brand-sub">IIT BOMBAY</span>
        </div>
      </div>

      <div className="nav-links">
        <button onClick={() => scrollToSection('hero-section')} className="nav-item">
          Core
        </button>
        <button onClick={() => scrollToSection('tracks-section')} className="nav-item">
          Tracks
        </button>
        <button onClick={() => scrollToSection('schedule-section')} className="nav-item">
          Timeline
        </button>
        <button onClick={() => scrollToSection('speakers-section')} className="nav-item">
          Lectures
        </button>
        <button onClick={() => scrollToSection('badge-section')} className="cyber-btn nav-action">
          Get Pass
        </button>
      </div>

      <style>{`
        .cyber-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 70px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 10%;
          background: rgba(6, 6, 12, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0, 240, 255, 0.08);
          z-index: 100;
          box-sizing: border-box;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .logo-icon {
          width: 24px;
          height: 24px;
          filter: drop-shadow(0 0 6px var(--neon-cyan));
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .brand-primary {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--text-white);
          line-height: 1.1;
        }

        .brand-sub {
          font-family: var(--font-title);
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.25em;
          color: var(--neon-cyan);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-item {
          background: none;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-title);
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: var(--transition-fast);
          padding: 6px 0;
          position: relative;
        }

        .nav-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--neon-cyan);
          transition: var(--transition-fast);
        }

        .nav-item:hover {
          color: var(--text-white);
          text-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
        }

        .nav-item:hover::after {
          width: 100%;
        }

        .nav-action {
          padding: 8px 18px;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 1; filter: drop-shadow(0 0 10px var(--neon-cyan)); }
          100% { transform: scale(1); opacity: 0.8; }
        }

        .animate-pulse {
          animation: pulse 2.5s infinite ease-in-out;
        }

        @media (max-width: 768px) {
          .cyber-navbar {
            padding: 0 5%;
          }
          .nav-links {
            gap: 15px;
          }
          .nav-item {
            display: none; /* Hide main links on mobile for simplicity, keeping just the action button */
          }
        }
      `}</style>
    </nav>
  );
}
