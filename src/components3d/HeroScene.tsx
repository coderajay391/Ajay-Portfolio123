import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      currentMount.appendChild(renderer.domElement);
    } catch {
      return; // WebGL not supported fallback
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00f2fe, 3, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x7f00ff, 3, 50);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Group for objects
    const group = new THREE.Group();
    scene.add(group);

    // Central Torus Knot (Futuristic Core)
    const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 128, 32);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x00c6ff,
      roughness: 0.15,
      metalness: 0.8,
      wireframe: false,
      transparent: true,
      opacity: 0.9,
      transmission: 0.2,
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    group.add(torusKnot);

    // Orbiting Satellites (Code Nodes)
    const sphereGeo = new THREE.SphereGeometry(0.25, 32, 32);
    const nodes: THREE.Mesh[] = [];
    const nodeCount = 5;
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const nodeMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x00f2fe : 0x7f00ff,
        roughness: 0.3,
        metalness: 0.9,
        emissive: i % 2 === 0 ? 0x004488 : 0x440088,
        emissiveIntensity: 0.5,
      });
      const node = new THREE.Mesh(sphereGeo, nodeMat);
      node.position.set(Math.cos(angle) * 2.8, Math.sin(angle) * 1.5, (Math.random() - 0.5) * 1.5);
      group.add(node);
      nodes.push(node);
    }

    // Particle field
    const particlesCount = 200;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesPositions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      particlesPositions[i] = (Math.random() - 0.5) * 15;
      particlesPositions[i + 1] = (Math.random() - 0.5) * 15;
      particlesPositions[i + 2] = (Math.random() - 0.5) * 15;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse damping
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.x = targetY * 0.5 + elapsedTime * 0.15;
      group.rotation.y = targetX * 0.5 + elapsedTime * 0.2;

      torusKnot.rotation.z = elapsedTime * 0.1;

      // Orbit nodes
      nodes.forEach((node, index) => {
        const speed = 0.5 + index * 0.1;
        const angle = elapsedTime * speed + (index / nodeCount) * Math.PI * 2;
        node.position.x = Math.cos(angle) * 3.2;
        node.position.z = Math.sin(angle) * 3.2;
      });

      particles.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[400px] md:h-[550px] flex items-center justify-center">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-80" />
    </div>
  );
}
