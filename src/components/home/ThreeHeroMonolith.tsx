import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Layers } from 'lucide-react';

export const ThreeHeroMonolith: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWireframe, setIsWireframe] = useState(false);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Master Group for rotation
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Central Architectural Monolith Geometry (Icosahedron + Octahedron Hybrid)
    const monolithGroup = new THREE.Group();
    masterGroup.add(monolithGroup);

    const coreGeo = new THREE.IcosahedronGeometry(2.8, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x121218,
      metalness: 0.85,
      roughness: 0.15,
      transmission: 0.6,
      thickness: 1.2,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: isWireframe,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    monolithGroup.add(coreMesh);

    // Wireframe Outer Cage
    const cageGeo = new THREE.IcosahedronGeometry(3.1, 1);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xc0c1ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const cageMesh = new THREE.Mesh(cageGeo, wireframeMat);
    monolithGroup.add(cageMesh);

    // Inner Glowing Core (Octahedron)
    const innerGeo = new THREE.OctahedronGeometry(1.6, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffb95f,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    monolithGroup.add(innerMesh);

    // Inner Glowing Sphere
    const glowSphereGeo = new THREE.SphereGeometry(1.0, 16, 16);
    const glowSphereMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.35,
    });
    const glowSphere = new THREE.Mesh(glowSphereGeo, glowSphereMat);
    monolithGroup.add(glowSphere);

    // 2. Orbital Gyroscopic Rings
    const ringGroup = new THREE.Group();
    masterGroup.add(ringGroup);

    const createTorusRing = (
      radius: number,
      tube: number,
      color: number,
      opacity: number,
      rotX: number,
      rotY: number
    ) => {
      const geo = new THREE.TorusGeometry(radius, tube, 16, 100);
      const mat = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.9,
        roughness: 0.2,
        transparent: true,
        opacity: opacity,
        emissive: color,
        emissiveIntensity: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = rotX;
      mesh.rotation.y = rotY;
      return mesh;
    };

    const ring1 = createTorusRing(4.2, 0.025, 0xc0c1ff, 0.6, Math.PI / 3, 0);
    const ring2 = createTorusRing(4.8, 0.02, 0xffb95f, 0.5, -Math.PI / 4, Math.PI / 6);
    const ring3 = createTorusRing(5.4, 0.015, 0x6366f1, 0.4, Math.PI / 6, -Math.PI / 3);
    ringGroup.add(ring1, ring2, ring3);

    // 3. Floating 3D Satellite Nodes (Data Beacons)
    const satellitesGroup = new THREE.Group();
    masterGroup.add(satellitesGroup);

    const satNodes: {
      mesh: THREE.Mesh;
      angle: number;
      speed: number;
      radius: number;
      height: number;
    }[] = [];
    const satCount = 8;
    const satGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);

    for (let i = 0; i < satCount; i++) {
      const satMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xc0c1ff : 0xffb95f,
        emissive: i % 2 === 0 ? 0x6366f1 : 0xffb95f,
        emissiveIntensity: 0.8,
        metalness: 0.8,
        roughness: 0.2,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      const radius = 3.6 + (i % 3) * 0.8;
      const angle = (i / satCount) * Math.PI * 2;
      const height = Math.sin(i * 1.5) * 1.5;

      satMesh.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
      satellitesGroup.add(satMesh);

      satNodes.push({
        mesh: satMesh,
        angle: angle,
        speed: 0.008 + (i % 4) * 0.003,
        radius: radius,
        height: height,
      });
    }

    // 4. Particle Constellation Field (1000 points in 3D volume)
    const particleCount = 1000;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const col1 = new THREE.Color(0xc0c1ff);
    const col2 = new THREE.Color(0xffb95f);
    const col3 = new THREE.Color(0x6366f1);

    for (let i = 0; i < particleCount; i++) {
      const r = 3.0 + Math.random() * 8.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      const mixCol = Math.random() > 0.6 ? col2 : Math.random() > 0.3 ? col1 : col3;
      particleColors[i * 3] = mixCol.r;
      particleColors[i * 3 + 1] = mixCol.g;
      particleColors[i * 3 + 2] = mixCol.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particleSystem);

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0e0e12, 2.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xc0c1ff, 2.8);
    dirLight1.position.set(5, 8, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffb95f, 1.8);
    dirLight2.position.set(-6, -4, 4);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x6366f1, 3.5, 12);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // Mouse Interaction & Inertia
    let targetRotationX = 0;
    let targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (isDragging) {
        const deltaX = clientX - previousMousePosition.x;
        const deltaY = clientY - previousMousePosition.y;

        targetRotationY += deltaX * 0.005;
        targetRotationX += deltaY * 0.005;

        previousMousePosition = { x: clientX, y: clientY };
      } else {
        const rect = container.getBoundingClientRect();
        const normX = (clientX - rect.left) / rect.width - 0.5;
        const normY = (clientY - rect.top) / rect.height - 0.5;
        targetRotationY = normX * 0.8;
        targetRotationX = normY * 0.8;
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    container.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth inertia rotation
      currentRotationX += (targetRotationX - currentRotationX) * 0.05;
      currentRotationY += (targetRotationY - currentRotationY) * 0.05;

      masterGroup.rotation.x = currentRotationX;
      masterGroup.rotation.y = currentRotationY;

      // Auto rotation
      if (isAutoRotate) {
        masterGroup.rotation.y += 0.004;
      }

      // Internal object movements
      coreMesh.rotation.x = elapsedTime * 0.2;
      coreMesh.rotation.y = elapsedTime * 0.3;

      cageMesh.rotation.x = -elapsedTime * 0.15;
      cageMesh.rotation.y = -elapsedTime * 0.25;

      innerMesh.rotation.x = elapsedTime * 0.6;
      innerMesh.rotation.z = elapsedTime * 0.4;

      const breathScale = 1.0 + Math.sin(elapsedTime * 2.0) * 0.04;
      innerMesh.scale.set(breathScale, breathScale, breathScale);

      // Ring rotations
      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.z = -elapsedTime * 0.3;
      ring3.rotation.z = elapsedTime * 0.25;

      // Satellites orbiting in 3D
      satNodes.forEach((sat, idx) => {
        sat.angle += sat.speed;
        const currentR = sat.radius + Math.sin(elapsedTime * 1.5 + idx) * 0.3;
        sat.mesh.position.x = Math.cos(sat.angle) * currentR;
        sat.mesh.position.z = Math.sin(sat.angle) * currentR;
        sat.mesh.position.y = sat.height + Math.sin(elapsedTime * 2 + idx) * 0.4;
        sat.mesh.rotation.x += 0.02;
        sat.mesh.rotation.y += 0.03;
      });

      // Particle subtle expansion/breathing
      particleSystem.rotation.y = -elapsedTime * 0.04;
      particleSystem.rotation.x = Math.sin(elapsedTime * 0.1) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      container.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      wireframeMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      glowSphereGeo.dispose();
      glowSphereMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [isWireframe, isAutoRotate]);

  return (
    <div
      className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] flex items-center justify-center select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Canvas Host */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top 3D Status Overlay Tag */}
      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 flex items-center gap-2.5 bg-[#141416]/85 border border-[#c0c1ff]/30 px-3 py-1.5 rounded-[8px] backdrop-blur-md">
        <div className="w-2 h-2 rounded-full bg-[#F59E0B] animate-ping" />
        <span className="font-mono text-[10px] sm:text-xs text-[#c0c1ff] uppercase tracking-wider font-semibold">
          Spatial Monolith • 3D Core
        </span>
      </div>

      {/* 3D Viewport Controls Bar (Floating Bottom-Right) */}
      <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 z-20 flex flex-wrap items-center gap-2 bg-[#101014]/90 border border-white/15 p-1.5 rounded-[10px] backdrop-blur-md shadow-xl">
        <button
          onClick={() => setIsWireframe(!isWireframe)}
          className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-[6px] border transition-all flex items-center gap-1.5 cursor-pointer ${
            isWireframe
              ? 'border-[#c0c1ff] bg-[#201f1f] text-[#c0c1ff]'
              : 'border-white/10 text-white/70 hover:border-[#c0c1ff]/50 hover:text-white'
          }`}
          title="Toggle 3D Geometric Wireframe"
        >
          <Layers className="w-3 h-3" />
          <span>Wireframe</span>
        </button>

        <button
          onClick={() => setIsAutoRotate(!isAutoRotate)}
          className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-[6px] border transition-all flex items-center gap-1.5 cursor-pointer ${
            isAutoRotate
              ? 'border-[#ffb95f] bg-[#201f1f] text-[#ffb95f]'
              : 'border-white/10 text-white/70 hover:border-[#ffb95f]/50 hover:text-white'
          }`}
          title="Toggle Auto Rotation Orbit"
        >
          <RotateCw className={`w-3 h-3 ${isAutoRotate ? 'animate-spin' : ''}`} />
          <span>{isAutoRotate ? 'Orbiting' : 'Paused'}</span>
        </button>

        <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-white/50 px-2 border-l border-white/10">
          <span>Drag to rotate</span>
        </div>
      </div>
    </div>
  );
};

export default ThreeHeroMonolith;
