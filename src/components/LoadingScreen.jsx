import React, { useState, useEffect } from 'react';
import { Terminal, ShieldAlert } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logText, setLogText] = useState('Booting Nexus v2.6...');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const logs = [
      'Booting Nexus v2.6...',
      'Accessing GPU parameters...',
      'Initializing WebGL 2.0 context...',
      'Loading shader pipelines...',
      'Compiling particle systems...',
      'Calibrating orbital matrix...',
      'Synching with IIT Bombay databases...',
      'Nexus core fully operational.'
    ];

    // Progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const step = Math.floor(Math.random() * 8) + 2;
        return Math.min(prev + step, 100);
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, []);

  // Update text log depending on progress
  useEffect(() => {
    const logs = [
      'Accessing GPU parameters...',
      'WebGL context active.',
      'Calibrating star particles...',
      'Injecting mesh materials...',
      'Calibrating camera matrices...',
      'Connecting nodes...',
      'Synthesizing virtual pass template...',
      'Decryption completed.'
    ];
    const logIndex = Math.min(Math.floor(progress / 13), logs.length - 1);
    setLogText(logs[logIndex]);

    if (progress === 100) {
      const timeout = setTimeout(() => {
        setVisible(false);
        if (onComplete) onComplete();
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  if (!visible) return null;

  return (
    <div className={`loading-overlay ${progress === 100 ? 'fade-out' : ''}`}>
      <div className="loader-content">
        {/* Glow Circular Tracker */}
        <div className="circular-loader">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" className="circle-bg" />
            <circle
              cx="50"
              cy="50"
              r="45"
              className="circle-progress"
              style={{
                strokeDasharray: 283,
                strokeDashoffset: 283 - (283 * progress) / 100
              }}
            />
          </svg>
          <div className="progress-percentage">{progress}%</div>
        </div>

        {/* Console display logs */}
        <div className="loader-terminal">
          <Terminal size={14} className="text-neon-cyan" />
          <span className="log-msg">{logText}</span>
        </div>

        <div className="loading-bar-flat-container">
          <div className="loading-bar-flat-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="techfest-tagline">
          IIT Bombay Science & Technology Festival
        </div>
      </div>

      <style>{`
        .loading-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background-color: var(--bg-darker);
          z-index: 9999;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .loading-overlay.fade-out {
          opacity: 0;
          pointer-events: none;
        }

        .loader-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 25px;
          width: 300px;
        }

        .circular-loader {
          position: relative;
          width: 120px;
          height: 120px;
        }

        .circular-loader svg {
          transform: rotate(-90deg);
        }

        .circular-loader circle {
          fill: none;
          stroke-width: 3;
        }

        .circular-loader .circle-bg {
          stroke: rgba(255, 255, 255, 0.02);
        }

        .circular-loader .circle-progress {
          stroke: var(--neon-cyan);
          stroke-linecap: round;
          transition: stroke-dashoffset 0.1s ease;
          filter: drop-shadow(0 0 4px var(--neon-cyan));
        }

        .progress-percentage {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--font-title);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-white);
        }

        .loader-terminal {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: monospace;
          font-size: 0.85rem;
          color: var(--text-muted);
          width: 100%;
          justify-content: center;
        }

        .log-msg {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .loading-bar-flat-container {
          width: 100%;
          height: 2px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 1px;
          overflow: hidden;
        }

        .loading-bar-flat-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink));
          transition: width 0.1s ease;
          box-shadow: 0 0 6px var(--neon-cyan);
        }

        .techfest-tagline {
          font-family: var(--font-title);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--text-dark);
          text-align: center;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
}
