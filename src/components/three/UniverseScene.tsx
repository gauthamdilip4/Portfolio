import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = debugExt
      ? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
  } catch {
    return true;
  }
}

function createStarSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(255, 255, 255, 0.72)');
    gradient.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const _dummyObj = new THREE.Object3D();

export function UniverseScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x06060c, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06060c, 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 0.15, 9.2);

    // Three-point cosmic studio lighting
    const hemiLight = new THREE.HemisphereLight(0xc7d2fe, 0x090912, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1f7, 1.35);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const pinkRimLight = new THREE.PointLight(0xff69b4, 4.8, 16, 1.6);
    pinkRimLight.position.set(-2.5, 2.2, 3.2);
    scene.add(pinkRimLight);

    const coolBackLight = new THREE.PointLight(0x6366f1, 2.8, 18, 1.6);
    coolBackLight.position.set(4.5, -2.8, -3.5);
    scene.add(coolBackLight);

    // Track disposable resources cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // 1. Deep-space starfield (dual layer for depth parallax)
    const starTexture = createStarSpriteTexture();
    textures.push(starTexture);

    const starCount = 1150;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const cWhite = new THREE.Color(0xeef2ff);
    const cIndigo = new THREE.Color(0x94a3d8);
    const cPink = new THREE.Color(0xff69b4);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const radius = 8 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      starPositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      starPositions[i3 + 2] = radius * Math.cos(phi) - 6;

      const roll = Math.random();
      const chosen = roll > 0.86 ? cPink : roll > 0.45 ? cIndigo : cWhite;
      const intensity = 0.55 + Math.random() * 0.45;
      starColors[i3] = chosen.r * intensity;
      starColors[i3 + 1] = chosen.g * intensity;
      starColors[i3 + 2] = chosen.b * intensity;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    geometries.push(starGeometry);

    const starMaterial = new THREE.PointsMaterial({
      size: 0.14,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    materials.push(starMaterial);

    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // 2. Composite Orbital Wireframe Core (Astrolabe THREE.Group)
    const orbitalRig = new THREE.Group();
    const updateRigPlacement = (viewportW: number) => {
      if (viewportW >= 1024) {
        orbitalRig.position.set(2.35, 0.05, 0);
        orbitalRig.scale.setScalar(1);
      } else if (viewportW >= 640) {
        orbitalRig.position.set(1.2, 0.25, -0.8);
        orbitalRig.scale.setScalar(0.84);
      } else {
        orbitalRig.position.set(0, 1.35, -1.6);
        orbitalRig.scale.setScalar(0.72);
      }
    };
    updateRigPlacement(width);
    scene.add(orbitalRig);

    // Part A: Inner dark faceted core
    const coreSolidGeo = new THREE.IcosahedronGeometry(0.92, 1);
    const coreSolidMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d18,
      metalness: 0.85,
      roughness: 0.28,
      flatShading: true,
    });
    geometries.push(coreSolidGeo);
    materials.push(coreSolidMat);
    const coreSolidMesh = new THREE.Mesh(coreSolidGeo, coreSolidMat);
    orbitalRig.add(coreSolidMesh);

    // Part B: Outer geodesic wireframe cage
    const cageSourceGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const cageEdgesGeo = new THREE.EdgesGeometry(cageSourceGeo, 1);
    cageSourceGeo.dispose();
    const cageLineMat = new THREE.LineBasicMaterial({
      color: 0xa5b4fc,
      transparent: true,
      opacity: 0.34,
    });
    geometries.push(cageEdgesGeo);
    materials.push(cageLineMat);
    const cageLines = new THREE.LineSegments(cageEdgesGeo, cageLineMat);
    orbitalRig.add(cageLines);

    // Part C: Inner pink harmonic wireframe nucleus
    const innerCageSource = new THREE.OctahedronGeometry(0.58, 1);
    const innerCageGeo = new THREE.EdgesGeometry(innerCageSource, 1);
    innerCageSource.dispose();
    const innerCageMat = new THREE.LineBasicMaterial({
      color: 0xff69b4,
      transparent: true,
      opacity: 0.65,
    });
    geometries.push(innerCageGeo);
    materials.push(innerCageMat);
    const innerCageLines = new THREE.LineSegments(innerCageGeo, innerCageMat);
    orbitalRig.add(innerCageLines);

    // Part D: Three precision orbital rings at distinct inclinations
    const ringPrimaryGeo = new THREE.TorusGeometry(1.52, 0.012, 12, 120);
    const ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: 0xff69b4,
      emissive: 0xff69b4,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.18,
    });
    geometries.push(ringPrimaryGeo);
    materials.push(ringPrimaryMat);
    const ringPrimary = new THREE.Mesh(ringPrimaryGeo, ringPrimaryMat);
    ringPrimary.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
    orbitalRig.add(ringPrimary);

    const ringSecondaryGeo = new THREE.TorusGeometry(1.94, 0.008, 10, 128);
    const ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.42,
    });
    geometries.push(ringSecondaryGeo);
    materials.push(ringSecondaryMat);
    const ringSecondary = new THREE.Mesh(ringSecondaryGeo, ringSecondaryMat);
    ringSecondary.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    orbitalRig.add(ringSecondary);

    const ringOuterGeo = new THREE.TorusGeometry(2.38, 0.006, 8, 144);
    const ringOuterMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.72,
      roughness: 0.58,
      transparent: true,
      opacity: 0.55,
    });
    geometries.push(ringOuterGeo);
    materials.push(ringOuterMat);
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.set(Math.PI * 0.14, -Math.PI * 0.24, 0.45);
    orbitalRig.add(ringOuter);

    // Part E: Instanced orbital node satellites
    const nodeCount = 24;
    const nodeGeo = new THREE.OctahedronGeometry(0.032, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xff8dc7,
      emissive: 0xff69b4,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.2,
    });
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    const orbitalNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    for (let i = 0; i < nodeCount; i++) {
      const ringRadius = i % 3 === 0 ? 1.52 : i % 3 === 1 ? 1.94 : 2.38;
      const angle = (i / nodeCount) * Math.PI * 2;
      const tilt = i % 3 === 0 ? 0.65 : i % 3 === 1 ? -0.48 : 0.22;
      _dummyObj.position.set(
        Math.cos(angle) * ringRadius,
        Math.sin(angle) * ringRadius * Math.sin(tilt),
        Math.sin(angle) * ringRadius * Math.cos(tilt),
      );
      _dummyObj.scale.setScalar(i % 4 === 0 ? 1.35 : 0.82);
      _dummyObj.updateMatrix();
      orbitalNodes.setMatrixAt(i, _dummyObj.matrix);
    }
    orbitalNodes.instanceMatrix.needsUpdate = true;
    orbitalNodes.computeBoundingSphere();
    orbitalRig.add(orbitalNodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking for smooth damped parallax
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetPointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      updateRigPlacement(nextW);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    // WebGL context safety
    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
      renderer.render(scene, camera);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (disposed || contextLost) return;

      const delta = Math.min(clock.getDelta(), 0.1);

      if (!prefersReducedMotion) {
        currentPointerX = THREE.MathUtils.damp(currentPointerX, targetPointerX, 3.2, delta);
        currentPointerY = THREE.MathUtils.damp(currentPointerY, targetPointerY, 3.2, delta);

        // Subtle continuous orbital motion
        coreSolidMesh.rotation.y += delta * 0.11;
        coreSolidMesh.rotation.x += delta * 0.05;
        cageLines.rotation.y -= delta * 0.08;
        innerCageLines.rotation.z += delta * 0.16;

        ringPrimary.rotation.z += delta * 0.14;
        ringSecondary.rotation.z -= delta * 0.09;
        ringOuter.rotation.y += delta * 0.05;
        orbitalNodes.rotation.y += delta * 0.04;

        starField.rotation.y += delta * 0.012;
        starField.rotation.x = THREE.MathUtils.damp(
          starField.rotation.x,
          currentPointerY * 0.06,
          2.5,
          delta,
        );

        orbitalRig.rotation.y = currentPointerX * 0.22;
        orbitalRig.rotation.x = -currentPointerY * 0.14;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        clock.getDelta();
        tick();
      }
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    // Kick off render
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden universe-radial-wash"
      >
        <div className="absolute right-[8%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-[#FF69B4]/25 opacity-60" />
        <div className="absolute right-[10%] top-1/2 h-60 w-60 -translate-y-1/2 rounded-full border border-white/10" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
