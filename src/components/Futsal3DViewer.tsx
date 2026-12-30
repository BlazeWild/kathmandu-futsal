import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PROJECT } from '../data/projectData';

interface Futsal3DViewerProps {
  mode: 'exterior' | 'interior';
}

/** Generate high-res procedural artificial turf texture with 5-a-side court markings */
function createTurfTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1240;
  const ctx = canvas.getContext('2d')!;

  // Base emerald artificial turf with subtle mowing stripes
  const stripeCount = 12;
  const stripeW = canvas.width / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1b7a46' : '#218b51';
    ctx.fillRect(i * stripeW, 0, stripeW, canvas.height);
  }

  // Slight micro-grain for turf realism
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 6000; i++) {
    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
  }

  // Map court area (92x52 ft) inside building (104x63 ft)
  const padX = (PROJECT.endRunoffFt / PROJECT.lengthFt) * canvas.width;
  const padY = (PROJECT.sideRunoffFt / PROJECT.widthFt) * canvas.height;
  const cw = canvas.width - padX * 2;
  const ch = canvas.height - padY * 2;

  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 9;
  ctx.strokeRect(padX, padY, cw, ch);

  // Centre line
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, padY);
  ctx.lineTo(canvas.width / 2, padY + ch);
  ctx.stroke();

  // Centre circle (R = 3.0 m ≈ 9.84 ft)
  const pxPerFt = cw / PROJECT.courtLengthFt;
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, 9.84 * pxPerFt, 0, Math.PI * 2);
  ctx.stroke();

  // Centre spot
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, 10, 0, Math.PI * 2);
  ctx.fill();

  // Penalty arcs (schematic 6 m)
  const penR = 14.5 * pxPerFt;
  ctx.beginPath();
  ctx.arc(padX, canvas.height / 2, penR, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(padX + cw, canvas.height / 2, penR, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.stroke();

  // Penalty spots
  ctx.beginPath();
  ctx.arc(padX + penR, canvas.height / 2, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(padX + cw - penR, canvas.height / 2, 7, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Generate subtle diamond mesh alpha texture for safety netting */
function createNetTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(15, 65, 52, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(64, 64);
  ctx.moveTo(64, 0); ctx.lineTo(0, 64);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 10);
  return tex;
}

export const Futsal3DViewer: React.FC<Futsal3DViewerProps> = ({ mode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [heightMode, setHeightMode] = useState<'13ft' | '18ft'>('18ft');
  const [lightingMode, setLightingMode] = useState<'day' | 'night'>(mode === 'interior' ? 'night' : 'day');
  const [showRoof, setShowRoof] = useState(true);
  const [showNet, setShowNet] = useState(true);

  useEffect(() => {
    setLightingMode(mode === 'interior' ? 'night' : 'day');
  }, [mode]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const width = el.clientWidth || 960;
    const height = el.clientHeight || 540;

    // Scene setup (1 unit = 1 metre)
    const scene = new THREE.Scene();
    const isNight = lightingMode === 'night';
    scene.background = new THREE.Color(isNight ? 0x0f172a : 0xdbeafe);
    scene.fog = new THREE.Fog(isNight ? 0x0f172a : 0xdbeafe, 65, 160);

    const camera = new THREE.PerspectiveCamera(mode === 'interior' ? 58 : 42, width / height, 0.1, 300);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;

    const L = PROJECT.lengthM; // 31.70 m
    const W = PROJECT.widthM;  // 19.20 m
    const eaveH = heightMode === '13ft' ? PROJECT.sketchColumnHeightM : PROJECT.recommendedEaveHeightM; // 3.96 vs 5.49
    const ridgeAdd = 2.0; // ~11.5° roof pitch
    const ridgeH = eaveH + ridgeAdd;

    // Camera presets
    if (mode === 'exterior') {
      camera.position.set(27, 13, 28);
      controls.target.set(0, 2.2, 2);
    } else {
      camera.position.set(-L / 2 + 2.8, 2.1, -W / 2 + 3.2);
      controls.target.set(L / 4, 1.3, 0.5);
    }
    controls.update();

    // Lighting
    const hemiLight = new THREE.HemisphereLight(
      isNight ? 0x334155 : 0xf0f9ff,
      isNight ? 0x0f172a : 0x64748b,
      isNight ? 0.55 : 1.0
    );
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(isNight ? 0x94a3b8 : 0xfff8e7, isNight ? 0.4 : 1.55);
    sunLight.position.set(24, 34, 22);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.left = -35;
    sunLight.shadow.camera.right = 35;
    sunLight.shadow.camera.top = 35;
    sunLight.shadow.camera.bottom = -35;
    scene.add(sunLight);

    // Surrounding ground plane (Kathmandu site apron)
    const groundMat = new THREE.MeshStandardMaterial({ color: isNight ? 0x1e293b : 0xcbd5e1, roughness: 0.95 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    scene.add(ground);

    // Designated Exterior Parking Area (south side, outside main structure)
    const parkMat = new THREE.MeshStandardMaterial({ color: isNight ? 0x263244 : 0x94a3b8, roughness: 0.9 });
    const parking = new THREE.Mesh(new THREE.BoxGeometry(L, 0.08, 7.6), parkMat);
    parking.position.set(0, -0.01, W / 2 + 4.9);
    parking.receiveShadow = true;
    scene.add(parking);

    // Parking stall stripes & simple car silhouettes
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
    for (let i = 0; i <= 5; i++) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 4.8), stripeMat);
      s.rotation.x = -Math.PI / 2;
      s.position.set(-L / 2 + 2 + i * 3.2, 0.04, W / 2 + 5.2);
      scene.add(s);
    }
    const carColors = [0x2563eb, 0xdc2626, 0x475569];
    carColors.forEach((col, i) => {
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.72, 4.0), new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.4 }));
      body.position.y = 0.52;
      body.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.58, 2.0), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 }));
      cabin.position.set(0, 1.12, -0.15);
      car.add(body, cabin);
      car.position.set(-L / 2 + 3.6 + i * 6.4, 0, W / 2 + 5.2);
      scene.add(car);
    });

    // Concrete plinth & turf court floor
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(L + 0.8, 0.22, W + 0.8),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 })
    );
    plinth.position.y = 0.07;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const turfTex = createTurfTexture();
    const turf = new THREE.Mesh(
      new THREE.PlaneGeometry(L, W),
      new THREE.MeshStandardMaterial({ map: turfTex, roughness: 0.82 })
    );
    turf.rotation.x = -Math.PI / 2;
    turf.position.y = 0.19;
    turf.receiveShadow = true;
    scene.add(turf);

    // Futsal Goals (3.0m W × 2.0m H × 1.0m D)
    const goalMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.3 });
    [-1, 1].forEach((dir) => {
      const gx = dir * (PROJECT.courtLengthM / 2);
      const goal = new THREE.Group();
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 12), goalMat);
      postL.position.set(0, 1.0, -1.5);
      const postR = postL.clone();
      postR.position.z = 1.5;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.0, 12), goalMat);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(0, 2.0, 0);
      const netBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 2.0, 3.0),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.55 })
      );
      netBox.position.set(dir * 0.5, 1.0, 0);
      goal.add(postL, postR, bar, netBox);
      goal.position.set(gx, 0.19, 0);
      scene.add(goal);
    });

    // Low perimeter concrete kerb
    const kerbMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    const kerbH = 0.9;
    const kN = new THREE.Mesh(new THREE.BoxGeometry(L + 0.3, kerbH, 0.2), kerbMat);
    kN.position.set(0, kerbH / 2 + 0.18, -W / 2);
    const kS = kN.clone(); kS.position.z = W / 2;
    const kW = new THREE.Mesh(new THREE.BoxGeometry(0.2, kerbH, W), kerbMat);
    kW.position.set(-L / 2, kerbH / 2 + 0.18, 0);
    const kE = kW.clone(); kE.position.x = L / 2;
    scene.add(kN, kS, kW, kE);

    // Structural Steel Frame (7 frames, 6 bays)
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.45, metalness: 0.65 });
    const bays = 6;
    const bayLen = L / bays;

    for (let i = 0; i <= bays; i++) {
      const fx = -L / 2 + i * bayLen;
      // Columns
      [-W / 2, W / 2].forEach((fz) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.28, eaveH, 0.28), steelMat);
        col.position.set(fx, eaveH / 2 + 0.18, fz);
        col.castShadow = true;
        scene.add(col);
      });

      // Bottom chord tie
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, W), steelMat);
      tie.position.set(fx, eaveH + 0.05, 0);
      scene.add(tie);

      // Sloped top chords
      const slopeLen = Math.hypot(W / 2 + 0.7, ridgeAdd);
      const slopeAng = Math.atan2(ridgeAdd, W / 2);
      [-1, 1].forEach((side) => {
        const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, slopeLen), steelMat);
        rafter.position.set(fx, eaveH + ridgeAdd / 2 + 0.18, side * (W / 4));
        rafter.rotation.x = side * slopeAng;
        rafter.castShadow = true;
        scene.add(rafter);
      });

      // Vertical truss posts
      [-W / 4, 0, W / 4].forEach((zOff) => {
        const hAtZ = zOff === 0 ? ridgeAdd : ridgeAdd / 2;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, hAtZ, 0.1), steelMat);
        post.position.set(fx, eaveH + hAtZ / 2 + 0.1, zOff);
        scene.add(post);
      });
    }

    // Eave beams & Ridge beam
    const ridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(L + 0.8, 0.2, 0.18), steelMat);
    ridgeBeam.position.set(0, ridgeH + 0.15, 0);
    scene.add(ridgeBeam);
    [-W / 2, W / 2].forEach((ez) => {
      const eave = new THREE.Mesh(new THREE.BoxGeometry(L + 0.8, 0.2, 0.18), steelMat);
      eave.position.set(0, eaveH + 0.05, ez);
      scene.add(eave);
    });

    // Roof Sheeting (toggleable)
    if (showRoof) {
      const slopeLen = Math.hypot(W / 2 + 0.85, ridgeAdd);
      const slopeAng = Math.atan2(ridgeAdd, W / 2);
      const roofMat = new THREE.MeshStandardMaterial({
        color: isNight ? 0x334155 : 0x60a5fa,
        roughness: 0.4,
        metalness: 0.5,
        transparent: true,
        opacity: mode === 'exterior' ? 0.94 : 0.98,
        side: THREE.DoubleSide,
      });
      [-1, 1].forEach((side) => {
        const sheet = new THREE.Mesh(new THREE.PlaneGeometry(L + 1.4, slopeLen), roofMat);
        sheet.position.set(0, eaveH + ridgeAdd / 2 + 0.34, side * (W / 4 + 0.2));
        sheet.rotation.x = Math.PI / 2 + side * slopeAng;
        sheet.castShadow = true;
        sheet.receiveShadow = true;
        scene.add(sheet);
      });
    }

    // LED Sports Floodlights (16 fixtures along sides)
    const ledHousingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const ledGlowMat = new THREE.MeshBasicMaterial({ color: isNight ? 0xfef9c3 : 0xfde68a });
    for (let i = 0; i < 8; i++) {
      const lx = -L / 2 + (i + 0.5) * (L / 8);
      [-1, 1].forEach((side) => {
        const lz = side * (W / 2 - 1.4);
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.35), ledHousingMat);
        housing.position.set(lx, eaveH - 0.12, lz);
        const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.26), ledGlowMat);
        glow.rotation.x = Math.PI / 2;
        glow.position.set(lx, eaveH - 0.19, lz);
        scene.add(housing, glow);
      });
    }
    if (isNight) {
      // Actual illumination inside court for dusk/night visualization
      [-L / 3, 0, L / 3].forEach((px) => {
        const pt = new THREE.PointLight(0xfffbeb, 18, 28, 1.3);
        pt.position.set(px, eaveH - 0.5, 0);
        scene.add(pt);
      });
    }

    // Perimeter Safety Netting (toggleable)
    if (showNet) {
      const netTex = createNetTexture();
      const netMat = new THREE.MeshBasicMaterial({
        map: netTex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const netH = eaveH - kerbH;
      const nN = new THREE.Mesh(new THREE.PlaneGeometry(L, netH), netMat);
      nN.position.set(0, kerbH + netH / 2 + 0.18, -W / 2);
      const nS = nN.clone(); nS.position.z = W / 2;
      const nW = new THREE.Mesh(new THREE.PlaneGeometry(W, netH), netMat);
      nW.rotation.y = Math.PI / 2;
      nW.position.set(-L / 2, kerbH + netH / 2 + 0.18, 0);
      const nE = nW.clone(); nE.position.x = L / 2;
      scene.add(nN, nS, nW, nE);
    }

    // Animation loop
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const onResize = () => {
      if (!el) return;
      const nw = el.clientWidth;
      const nh = el.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
      turfTex.dispose();
    };
  }, [mode, heightMode, lightingMode, showRoof, showNet]);

  return (
    <div className="viewer3d-wrap">
      <div className="viewer3d-toolbar">
        <div className="viewer3d-group">
          <span className="viewer3d-label">Eave Height:</span>
          <button className={`pill-btn ${heightMode === '13ft' ? 'active warn' : ''}`} onClick={() => setHeightMode('13ft')}>
            13 ft (Sketch)
          </button>
          <button className={`pill-btn ${heightMode === '18ft' ? 'active' : ''}`} onClick={() => setHeightMode('18ft')}>
            18 ft (Rec. TBC)
          </button>
        </div>
        <div className="viewer3d-group">
          <span className="viewer3d-label">Lighting:</span>
          <button className={`pill-btn ${lightingMode === 'day' ? 'active' : ''}`} onClick={() => setLightingMode('day')}>
            Daylight
          </button>
          <button className={`pill-btn ${lightingMode === 'night' ? 'active' : ''}`} onClick={() => setLightingMode('night')}>
            Evening / LED
          </button>
        </div>
        <div className="viewer3d-group">
          <button className={`pill-btn ${showRoof ? 'active' : ''}`} onClick={() => setShowRoof(!showRoof)}>
            {showRoof ? 'Roof: ON' : 'Roof: OFF'}
          </button>
          <button className={`pill-btn ${showNet ? 'active' : ''}`} onClick={() => setShowNet(!showNet)}>
            {showNet ? 'Netting: ON' : 'Netting: OFF'}
          </button>
        </div>
      </div>

      <div ref={containerRef} className="viewer3d-canvas" />

      <div className="viewer3d-caption">
        <span><strong>Interactive 3D Model</strong> — Drag to orbit • Scroll to zoom • Right-drag to pan</span>
        <span>True proportions: 104 ft × 63 ft (31.70 m × 19.20 m) • Court: 92 ft × 52 ft • Conceptual visual only (sizes TBC)</span>
      </div>
    </div>
  );
};
