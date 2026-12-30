import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function FallbackOrb() {
  return (
    <div className="relative w-full h-full flex items-center justify-center" aria-hidden="true">
      <div className="relative w-72 h-72 sm:w-80 sm:h-80">
        <div className="absolute inset-0 rounded-full border border-[#8B5CF6]/30 animate-[spin_28s_linear_infinite]" />
        <div className="absolute inset-5 rounded-full border border-dashed border-[#38BDF8]/35 animate-[spin_22s_linear_infinite_reverse]" />
        <div className="absolute inset-12 rounded-full border border-[#22D3EE]/30 bg-gradient-to-br from-[#8B5CF6]/20 via-[#101522]/60 to-[#22D3EE]/15 backdrop-blur-xl shadow-glow-violet" />
        <div className="absolute inset-[34%] rounded-full bg-gradient-to-tr from-[#8B5CF6]/55 to-[#22D3EE]/45 blur-xl animate-pulse-soft" />
        <svg viewBox="0 0 320 320" className="absolute inset-0 w-full h-full opacity-75">
          <ellipse cx="160" cy="160" rx="135" ry="48" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" transform="rotate(-22 160 160)" />
          <ellipse cx="160" cy="160" rx="126" ry="42" fill="none" stroke="#8B5CF6" strokeOpacity="0.4" strokeWidth="1" transform="rotate(34 160 160)" />
          <circle cx="268" cy="116" r="4" fill="#22D3EE" />
          <circle cx="66" cy="212" r="3.5" fill="#8B5CF6" />
          <circle cx="195" cy="48" r="3" fill="#38BDF8" />
        </svg>
      </div>
    </div>
  );
}

export default function HeroSphere() {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let frameId;
    let disposed = false;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const group = new THREE.Group();
    scene.add(group);

    // 1. Geodesic outer wireframe shell
    const outerGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const wireGeo = new THREE.WireframeGeometry(outerGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireMesh);

    // 2. Inner translucent glass-like polyhedron
    const innerGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // 3. Soft glowing core sphere
    const coreGeo = new THREE.SphereGeometry(0.54, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x101522,
      transparent: true,
      opacity: 0.85,
    });
    group.add(new THREE.Mesh(coreGeo, coreMat));

    // 4. Connected node cloud around the sphere (Fibonacci distribution)
    const nodeCount = 72;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const nodeVecs = [];
    const palette = [
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#38BDF8'),
      new THREE.Color('#22D3EE'),
    ];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const r = 1.68 + (i % 5 === 0 ? 0.12 : 0);
      const x = Math.cos(theta) * radiusAtY * r;
      const z = Math.sin(theta) * radiusAtY * r;
      const ny = y * r;

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = ny;
      nodePositions[i * 3 + 2] = z;
      nodeVecs.push(new THREE.Vector3(x, ny, z));

      const c = palette[i % palette.length];
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const nodePoints = new THREE.Points(pointsGeo, pointsMat);
    group.add(nodePoints);

    // Subtle edges connecting nearest nodes
    const edgePositions = [];
    for (let i = 0; i < nodeVecs.length; i++) {
      for (let j = i + 1; j < nodeVecs.length; j++) {
        if (nodeVecs[i].distanceTo(nodeVecs[j]) < 0.92) {
          edgePositions.push(
            nodeVecs[i].x,
            nodeVecs[i].y,
            nodeVecs[i].z,
            nodeVecs[j].x,
            nodeVecs[j].y,
            nodeVecs[j].z
          );
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.18,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    group.add(edgeLines);

    // 5. Dual tilted orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.18, 0.008, 12, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.39;
    ring1.rotation.y = Math.PI * 0.14;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.38, 0.006, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI * 0.56;
    ring2.rotation.y = -Math.PI * 0.24;
    group.add(ring2);

    // Orbiting satellite nodes on rings
    const satGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const sat1 = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    sat1.position.set(2.18, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: 0xa78bfa }));
    sat2.position.set(-2.38, 0, 0);
    ring2.add(sat2);

    // Ambient starfield dust
    const dustCount = 120;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 8.5;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 1.2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.025,
      transparent: true,
      opacity: 0.45,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Pointer parallax tracking
    const mouse = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      mouse.x = Math.max(-1, Math.min(1, nx));
      mouse.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const renderFrame = () => {
      if (disposed) return;
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        group.rotation.y += (mouse.x * 0.45 + t * 0.14 - group.rotation.y) * 0.04;
        group.rotation.x += (mouse.y * 0.28 + Math.sin(t * 0.25) * 0.08 - group.rotation.x) * 0.04;
        innerMesh.rotation.y = -t * 0.28;
        innerMesh.rotation.x = t * 0.18;
        ring1.rotation.z = t * 0.34;
        ring2.rotation.z = -t * 0.24;
        dust.rotation.y = t * 0.025;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      [outerGeo, wireGeo, innerGeo, coreGeo, pointsGeo, edgeGeo, ring1Geo, ring2Geo, satGeo, dustGeo].forEach((g) => g.dispose());
      [wireMat, innerMat, coreMat, pointsMat, edgeMat, ring1Mat, ring2Mat, dustMat].forEach((m) => m.dispose());
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return <FallbackOrb />;
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D digital neural sphere visualization"
      role="img"
    />
  );
}
