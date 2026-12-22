/**
 * Subtle abstract 3D scene for hero.
 * Geometric forms + soft particles. Performance conscious.
 */
(function () {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // Soft ambient + directional
  const ambient = new THREE.AmbientLight(0x3ee0c2, 0.15);
  scene.add(ambient);
  const dir = new THREE.DirectionalLight(0xffffff, 0.4);
  dir.position.set(4, 6, 5);
  scene.add(dir);

  // Group of abstract meshes
  const group = new THREE.Group();
  scene.add(group);

  const material = new THREE.MeshStandardMaterial({
    color: 0x1a1a1e,
    metalness: 0.65,
    roughness: 0.35,
    flatShading: true
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x3ee0c2,
    metalness: 0.4,
    roughness: 0.5,
    emissive: 0x3ee0c2,
    emissiveIntensity: 0.15
  });

  // Main torus knot (subtle)
  const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.4, 0.32, 100, 16),
    material
  );
  torus.position.set(2.2, 0.3, 0);
  group.add(torus);

  // Floating boxes
  for (let i = 0; i < 7; i++) {
    const size = 0.25 + Math.random() * 0.45;
    const geo = new THREE.BoxGeometry(size, size, size);
    const mat = Math.random() > 0.7 ? accentMat : material;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 3
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    mesh.userData = {
      speed: 0.002 + Math.random() * 0.004,
      amp: 0.3 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2
    };
    group.add(mesh);
  }

  // Soft particle field
  const particleCount = 180;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x3ee0c2,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Resize
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  // Mouse parallax
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  });

  // Animation loop
  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame += 0.008;

    targetX += (mouseX * 0.4 - targetX) * 0.04;
    targetY += (mouseY * 0.3 - targetY) * 0.04;

    group.rotation.y = frame * 0.15 + targetX * 0.3;
    group.rotation.x = targetY * 0.2;
    group.position.x = targetX * 0.5;
    group.position.y = -targetY * 0.3;

    torus.rotation.x += 0.003;
    torus.rotation.y += 0.002;

    group.children.forEach((child, i) => {
      if (child.userData && child.userData.speed) {
        child.position.y += Math.sin(frame * 2 + child.userData.phase) * 0.002;
        child.rotation.x += child.userData.speed;
        child.rotation.y += child.userData.speed * 0.7;
      }
    });

    particles.rotation.y = frame * 0.05;
    renderer.render(scene, camera);
  }
  animate();
})();
