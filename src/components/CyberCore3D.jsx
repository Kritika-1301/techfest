import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Icosahedron, Octahedron, Float } from '@react-three/drei';
import * as THREE from 'three';

// Subcomponent: The central futuristic Nexus Core
function NexusCore({ scrollProgress, mouse }) {
  const outerRef = useRef();
  const innerRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    // Auto-spin base
    if (outerRef.current) {
      outerRef.current.rotation.y = elapsed * 0.15 + mouse.current.x * 0.2;
      outerRef.current.rotation.x = elapsed * 0.1 + mouse.current.y * 0.2;
      
      // Expansion effect based on scroll progress: split outer frame outward
      const scale = 1.0 + scrollProgress.current * 0.6;
      outerRef.current.scale.set(scale, scale, scale);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -elapsed * 0.3 - mouse.current.x * 0.1;
      innerRef.current.rotation.z = elapsed * 0.2;
      
      // Pulse inner core
      const pulse = 1.0 + Math.sin(elapsed * 3) * 0.05;
      innerRef.current.scale.set(pulse, pulse, pulse);
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2;
      ringRef.current.rotation.z = -elapsed * 0.05;
    }
  });

  return (
    <group>
      {/* Outer Geometric Wireframe (splits and grows on scroll) */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2, 2]} />
        <meshBasicMaterial 
          color="#00f0ff" 
          wireframe 
          transparent 
          opacity={0.4} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial 
          color="#ff007f" 
          emissive="#ff007f"
          emissiveIntensity={1.5}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Solid Core Sphere (Central light source) */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Outer Orbit Ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[2.5, 2.55, 64]} />
        <meshBasicMaterial 
          color="#9d00ff" 
          side={THREE.DoubleSide} 
          transparent 
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

// Subcomponent: Floating orbiting clusters (satellites representing Tech Tracks)
function TrackClusters({ scrollProgress }) {
  const groupRef = useRef();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Rotate cluster group
      groupRef.current.rotation.y = elapsed * 0.05;
      
      // Fade clusters in/out depending on scroll
      const opacity = Math.min(1.0, Math.max(0.0, scrollProgress.current * 1.5));
      groupRef.current.children.forEach((child) => {
        if (child.material) {
          child.material.opacity = opacity * 0.5;
        }
      });
    }
  });

  // Track nodes (AI, Quantum, Biotech, Cybersec)
  const tracks = [
    { pos: [4, 2, -1], color: '#00f0ff' },
    { pos: [-4, -2, 1], color: '#ff007f' },
    { pos: [3, -3, 3], color: '#9d00ff' },
    { pos: [-3, 3, -3], color: '#0066ff' }
  ];

  return (
    <group ref={groupRef}>
      {tracks.map((track, i) => (
        <mesh key={i} position={track.pos}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshBasicMaterial 
            color={track.color} 
            wireframe 
            transparent 
            opacity={0} 
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

// Subcomponent: Custom Starfield that reacts slightly to mouse
function FloatingParticles({ mouse }) {
  const particlesRef = useRef();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsed * 0.005 + mouse.current.x * 0.05;
      particlesRef.current.rotation.x = elapsed * 0.002 + mouse.current.y * 0.05;
    }
  });

  return (
    <group ref={particlesRef}>
      <Stars radius={100} depth={50} count={3500} factor={6} saturation={0.5} fade speed={1.5} />
    </group>
  );
}

// Camera controller that performs smooth scroll-based lerping
function SceneController({ scrollProgress, mouse }) {
  const { camera } = useThree();

  useFrame(() => {
    const progress = scrollProgress.current;

    // Define camera path based on scroll sections
    // Section 0 (Hero): [0, 0, 8]
    // Section 1 (About/Tracks): [-4, 2, 6]
    // Section 2 (Schedule): [4, -1, 5]
    // Section 3 (Speakers): [0, 1.5, 3.5]
    // Section 4 (Pass Customizer): [0, -6, 7]

    let targetX = 0;
    let targetY = 0;
    let targetZ = 8;

    if (progress <= 0.25) {
      // Blend Hero -> Section 1
      const alpha = progress / 0.25;
      targetX = THREE.MathUtils.lerp(0, -4, alpha);
      targetY = THREE.MathUtils.lerp(0, 2, alpha);
      targetZ = THREE.MathUtils.lerp(8, 6, alpha);
    } else if (progress <= 0.5) {
      // Blend Section 1 -> Section 2
      const alpha = (progress - 0.25) / 0.25;
      targetX = THREE.MathUtils.lerp(-4, 4, alpha);
      targetY = THREE.MathUtils.lerp(2, -1, alpha);
      targetZ = THREE.MathUtils.lerp(6, 5, alpha);
    } else if (progress <= 0.75) {
      // Blend Section 2 -> Section 3 (Speakers)
      const alpha = (progress - 0.5) / 0.25;
      targetX = THREE.MathUtils.lerp(4, 0, alpha);
      targetY = THREE.MathUtils.lerp(-1, 1.5, alpha);
      targetZ = THREE.MathUtils.lerp(5, 3.5, alpha);
    } else {
      // Blend Section 3 -> Section 4 (Customizer)
      const alpha = (progress - 0.75) / 0.25;
      targetX = THREE.MathUtils.lerp(0, 0, alpha);
      targetY = THREE.MathUtils.lerp(1.5, -6, alpha);
      targetZ = THREE.MathUtils.lerp(3.5, 7, alpha);
    }

    // Add mouse influence for parallax effect
    const mouseX = mouse.current.x * 0.8;
    const mouseY = mouse.current.y * 0.8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX + mouseX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + mouseY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);

    // Look slightly towards the center core, with look-at interpolation
    const lookAtPos = new THREE.Vector3(0, 0, 0);
    // Adjust target lookup depending on height (if camera goes down to -6, look down to -5)
    if (progress > 0.75) {
      lookAtPos.y = -5;
    }
    camera.lookAt(lookAtPos);
  });

  return null;
}

export default function CyberCore3D({ scrollProgress }) {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates to [-1, 1]
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff007f" />
        
        <FloatingParticles mouse={mouse} />
        <NexusCore scrollProgress={scrollProgress} mouse={mouse} />
        <TrackClusters scrollProgress={scrollProgress} />
        
        <SceneController scrollProgress={scrollProgress} mouse={mouse} />
      </Canvas>
    </div>
  );
}
