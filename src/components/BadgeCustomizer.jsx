import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, RoundedBox } from '@react-three/drei';
import { User, QrCode, Sliders, CheckCircle, Flame } from 'lucide-react';
import * as THREE from 'three';

// Subcomponent: The 3D Badge rendering in the canvas
function InteractiveBadge({ name, role, colorTheme, textureType }) {
  const badgeRef = useRef();

  // Gentle floating animation
  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (badgeRef.current) {
      badgeRef.current.position.y = Math.sin(elapsed * 1.5) * 0.15;
      badgeRef.current.rotation.y = elapsed * 0.2; // Slow auto rotation
    }
  });

  // Color mapping
  const colorMap = {
    cyan: { primary: '#00f0ff', secondary: '#0066ff', glow: '#00f0ff' },
    pink: { primary: '#ff007f', secondary: '#9d00ff', glow: '#ff007f' },
    purple: { primary: '#9d00ff', secondary: '#ff007f', glow: '#9d00ff' },
    orange: { primary: '#ff6c00', secondary: '#ffa200', glow: '#ff6c00' }
  };

  const selectedColor = colorMap[colorTheme] || colorMap.cyan;

  // Barcode lines
  const barcodeLines = Array.from({ length: 15 }).map((_, i) => ({
    width: Math.random() * 0.05 + 0.01,
    offset: -0.8 + i * 0.12
  }));

  return (
    <group ref={badgeRef}>
      {/* Outer Badge Frame */}
      <RoundedBox args={[3.2, 5.0, 0.15]} radius={0.12} smoothness={4}>
        <meshPhysicalMaterial
          color="#0d0d1a"
          roughness={0.1}
          metalness={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={textureType === 'holographic' ? 0.3 : 0}
          thickness={0.5}
        />
      </RoundedBox>

      {/* Holographic / Grid overlay */}
      <RoundedBox args={[3.22, 5.02, 0.16]} radius={0.13} smoothness={4}>
        <meshBasicMaterial
          color={selectedColor.primary}
          wireframe={textureType === 'grid'}
          transparent
          opacity={textureType === 'grid' ? 0.25 : textureType === 'holographic' ? 0.15 : 0.05}
          blending={THREE.AdditiveBlending}
        />
      </RoundedBox>

      {/* Glow Border Rim */}
      <RoundedBox args={[3.25, 5.05, 0.05]} radius={0.13} smoothness={4}>
        <meshBasicMaterial
          color={selectedColor.primary}
          wireframe
          transparent
          opacity={0.6}
        />
      </RoundedBox>

      {/* Badge Top Clip Hole */}
      <mesh position={[0, 2.2, 0.09]}>
        <cylinderGeometry args={[0.2, 0.2, 0.05, 32]} />
        <meshBasicMaterial color="#05050f" />
      </mesh>

      {/* Front Face elements */}
      <group position={[0, 0, 0.081]}>
        
        {/* Header Title */}
        <Text
          position={[0, 1.8, 0]}
          fontSize={0.16}
          color="#ffffff"
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ1sLyhxOT1ur0-9MHq4.woff2"
          anchorX="center"
        >
          TECHFEST 2026
        </Text>

        {/* Subheader */}
        <Text
          position={[0, 1.55, 0]}
          fontSize={0.1}
          color={selectedColor.primary}
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ1sLyhxOT1ur0-9MHq4.woff2"
          anchorX="center"
        >
          IIT BOMBAY
        </Text>

        {/* Avatar Placeholder Ring */}
        <mesh position={[0, 0.6, 0]}>
          <ringGeometry args={[0.55, 0.6, 32]} />
          <meshBasicMaterial color={selectedColor.primary} />
        </mesh>

        <Text
          position={[0, 0.55, 0]}
          fontSize={0.5}
          color={selectedColor.primary}
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ1sLyhxOT1ur0-9MHq4.woff2"
          anchorX="center"
          anchorY="middle"
          opacity={0.3}
        >
          TF
        </Text>

        {/* Name Printed */}
        <Text
          position={[0, -0.4, 0]}
          fontSize={0.24}
          color="#ffffff"
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ1sLyhxOT1ur0-9MHq4.woff2"
          anchorX="center"
          maxWidth={2.8}
        >
          {name.toUpperCase() || 'PASS HOLDER'}
        </Text>

        {/* Role label background */}
        <mesh position={[0, -1.0, -0.01]}>
          <planeGeometry args={[1.8, 0.35]} />
          <meshBasicMaterial color={selectedColor.primary} transparent opacity={0.15} />
        </mesh>
        
        {/* Role Text */}
        <Text
          position={[0, -1.0, 0]}
          fontSize={0.13}
          color={selectedColor.primary}
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ1sLyhxOT1ur0-9MHq4.woff2"
          anchorX="center"
          anchorY="middle"
        >
          {role.toUpperCase()}
        </Text>

        {/* Barcode representation at the bottom */}
        <group position={[0, -1.8, 0]}>
          {barcodeLines.map((line, idx) => (
            <mesh key={idx} position={[line.offset, 0, 0]}>
              <planeGeometry args={[line.width, 0.45]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
            </mesh>
          ))}
          <Text
            position={[0, -0.32, 0]}
            fontSize={0.07}
            color="#8a99ad"
            font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ1sLyhxOT1ur0-9MHq4.woff2"
            anchorX="center"
          >
            NEXUS-778939-2026
          </Text>
        </group>
      </group>
    </group>
  );
}

export default function BadgeCustomizer() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Attendee');
  const [colorTheme, setColorTheme] = useState('cyan');
  const [textureType, setTextureType] = useState('holographic');
  const [registered, setRegistered] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <section className="scroll-section" id="badge-section">
      <div className="tech-header">
        <span className="section-tag">Digital Ticket</span>
        <h2>Virtual Pass Generator</h2>
      </div>

      <div className="customizer-container">
        {/* Left Side: Controls Form */}
        <div className="customizer-form cyber-card">
          <div className="corner-bracket top-left"></div>
          <div className="corner-bracket top-right"></div>
          <div className="corner-bracket bottom-left"></div>
          <div className="corner-bracket bottom-right"></div>

          {!registered ? (
            <form onSubmit={handleRegister}>
              <div className="form-section-title">
                <Sliders size={18} className="text-neon-cyan" />
                <span>Configure Ticket Metadata</span>
              </div>

              <div className="form-group">
                <label>Name</label>
                <div className="input-with-icon">
                  <User size={16} />
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value.substring(0, 20))}
                    maxLength={20}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Access Tier</label>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="Attendee">Standard Attendee</option>
                  <option value="Competitor">Event Competitor</option>
                  <option value="Speaker">Keynote Speaker</option>
                  <option value="VIP">VIP Access</option>
                </select>
              </div>

              <div className="form-group">
                <label>Hologram Shader Color</label>
                <div className="color-selector">
                  <button
                    type="button"
                    className={`color-dot cyan ${colorTheme === 'cyan' ? 'active' : ''}`}
                    onClick={() => setColorTheme('cyan')}
                  ></button>
                  <button
                    type="button"
                    className={`color-dot pink ${colorTheme === 'pink' ? 'active' : ''}`}
                    onClick={() => setColorTheme('pink')}
                  ></button>
                  <button
                    type="button"
                    className={`color-dot purple ${colorTheme === 'purple' ? 'active' : ''}`}
                    onClick={() => setColorTheme('purple')}
                  ></button>
                  <button
                    type="button"
                    className={`color-dot orange ${colorTheme === 'orange' ? 'active' : ''}`}
                    onClick={() => setColorTheme('orange')}
                  ></button>
                </div>
              </div>

              <div className="form-group">
                <label>Nanotexture Type</label>
                <div className="texture-selector">
                  <button
                    type="button"
                    className={`texture-btn ${textureType === 'holographic' ? 'active' : ''}`}
                    onClick={() => setTextureType('holographic')}
                  >
                    Holo Glass
                  </button>
                  <button
                    type="button"
                    className={`texture-btn ${textureType === 'grid' ? 'active' : ''}`}
                    onClick={() => setTextureType('grid')}
                  >
                    Grid Mesh
                  </button>
                  <button
                    type="button"
                    className={`texture-btn ${textureType === 'solid' ? 'active' : ''}`}
                    onClick={() => setTextureType('solid')}
                  >
                    Gloss solid
                  </button>
                </div>
              </div>

              <button type="submit" className="cyber-btn pink register-submit">
                <Flame size={18} />
                Generate WebGL Pass
              </button>
            </form>
          ) : (
            <div className="registered-success">
              <CheckCircle size={56} className="text-neon-cyan success-icon" />
              <h3>Identity Decrypted!</h3>
              <p>
                Your customized virtual pass has been generated on the blockchain. Scan the QR code
                at the gates of IIT Bombay.
              </p>
              <div className="badge-meta-review">
                <div><span>Name:</span> <strong>{name.toUpperCase()}</strong></div>
                <div><span>Access:</span> <strong>{role.toUpperCase()}</strong></div>
                <div><span>UUID:</span> <code>{Math.random().toString(16).substr(2, 8).toUpperCase()}-{colorTheme}</code></div>
              </div>
              <button onClick={() => setRegistered(false)} className="cyber-btn">
                Edit Configuration
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Interactive 3D Canvas */}
        <div className="customizer-preview cyber-card">
          <div className="corner-bracket top-left"></div>
          <div className="corner-bracket top-right"></div>
          <div className="corner-bracket bottom-left"></div>
          <div className="corner-bracket bottom-right"></div>

          <div className="canvas-badge-box">
            <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }}>
              <ambientLight intensity={0.7} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
              <pointLight position={[-10, -10, -10]} intensity={1.0} color="#00f0ff" />
              
              <InteractiveBadge
                name={name || 'PASS HOLDER'}
                role={role}
                colorTheme={colorTheme}
                textureType={textureType}
              />
              
              <OrbitControls 
                enableZoom={false} 
                maxPolarAngle={Math.PI / 1.5} 
                minPolarAngle={Math.PI / 3}
              />
            </Canvas>
          </div>
          <div className="preview-instructions">
            <QrCode size={14} className="text-neon-cyan" />
            <span>Interactive WebGL Object: Click & drag to rotate ticket</span>
          </div>
        </div>
      </div>

      <style>{`
        .customizer-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          width: 100%;
          max-width: 1100px;
          margin-top: 20px;
        }

        .customizer-form {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 35px;
        }

        .form-section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-title);
          font-size: 1.1rem;
          color: var(--text-white);
          margin-bottom: 25px;
          text-transform: uppercase;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 10px;
        }

        .form-group {
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-family: var(--font-title);
          font-size: 0.85rem;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-with-icon svg {
          position: absolute;
          left: 15px;
          color: var(--neon-cyan);
        }

        .input-with-icon input {
          width: 100%;
          padding: 12px 12px 12px 45px;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          color: var(--text-white);
          font-family: var(--font-body);
          font-size: 1rem;
          transition: var(--transition-fast);
        }

        .input-with-icon input:focus {
          outline: none;
          border-color: var(--neon-cyan);
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.15);
        }

        .form-group select {
          padding: 12px 15px;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          color: var(--text-white);
          font-family: var(--font-body);
          font-size: 1rem;
          transition: var(--transition-fast);
          cursor: pointer;
        }

        .form-group select:focus {
          outline: none;
          border-color: var(--neon-cyan);
        }

        .color-selector {
          display: flex;
          gap: 12px;
        }

        .color-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          transition: var(--transition-fast);
          position: relative;
        }

        .color-dot.cyan { background-color: var(--neon-cyan); }
        .color-dot.pink { background-color: var(--neon-pink); }
        .color-dot.purple { background-color: var(--neon-purple); }
        .color-dot.orange { background-color: #ff6c00; }

        .color-dot.active {
          border-color: var(--text-white);
          box-shadow: 0 0 12px currentColor;
        }

        .texture-selector {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
        }

        .texture-btn {
          padding: 10px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          color: var(--text-muted);
          border-radius: 6px;
          font-family: var(--font-title);
          font-size: 0.85rem;
          text-transform: uppercase;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .texture-btn.active, .texture-btn:hover {
          background: rgba(0, 240, 255, 0.05);
          color: var(--neon-cyan);
          border-color: var(--neon-cyan);
        }

        .register-submit {
          margin-top: 15px;
          width: 100%;
        }

        .customizer-preview {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          height: 480px;
        }

        .canvas-badge-box {
          width: 100%;
          height: 390px;
          cursor: grab;
        }
        
        .canvas-badge-box:active {
          cursor: grabbing;
        }

        .preview-instructions {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          font-size: 0.8rem;
          text-transform: uppercase;
          font-family: var(--font-title);
          letter-spacing: 0.05em;
          margin-top: 15px;
        }

        .registered-success {
          text-align: center;
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .success-icon {
          animation: floatSuccess 2s ease-in-out infinite alternate;
          margin-bottom: 15px;
        }

        @keyframes floatSuccess {
          0% { transform: translateY(0); }
          100% { transform: translateY(-8px); filter: drop-shadow(0 0 10px var(--neon-cyan)); }
        }

        .badge-meta-review {
          width: 100%;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 6px;
          padding: 15px;
          margin: 20px 0;
          text-align: left;
          font-size: 0.95rem;
        }

        .badge-meta-review div {
          margin-bottom: 8px;
          display: flex;
          justify-content: space-between;
        }
        
        .badge-meta-review div:last-child {
          margin-bottom: 0;
        }

        .badge-meta-review span {
          color: var(--text-muted);
        }

        .badge-meta-review code {
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 6px;
          border-radius: 4px;
          color: var(--neon-cyan);
        }

        @media (max-width: 900px) {
          .customizer-container {
            grid-template-columns: 1fr;
            max-width: 500px;
          }
          .customizer-preview {
            height: 400px;
          }
          .canvas-badge-box {
            height: 310px;
          }
        }
      `}</style>
    </section>
  );
}
