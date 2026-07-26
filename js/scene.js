import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const COLORS = {
  floor: 0x12151c,
  wall: 0x1a2030,
  wood: 0x3a2a1a,
  gold: 0xc9b07a,
  robe: 0x111111,
  prosecution: 0x8b1e1e,
  defense: 0x1e3a5f,
  accused: 0x2a2a2a,
  accent: 0xe8d2a0,
  light: 0xfff1d0,
};

function makeFigure({ color, height = 1.7, labelColor = 0xe8d2a0 }) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.22, height * 0.45, 6, 12),
    new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.1 })
  );
  body.position.y = height * 0.45;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xd8c3a5, roughness: 0.7 })
  );
  head.position.y = height * 0.95;
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.015, 8, 32),
    new THREE.MeshBasicMaterial({ color: labelColor, transparent: true, opacity: 0.55 })
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.y = height * 1.2;
  g.add(body, head, halo);
  g.userData.halo = halo;
  return g;
}

function makeDesk(w, d, h, color = COLORS.wood) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.05 })
  );
  mesh.position.y = h / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createTribunal(container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080c);
  scene.fog = new THREE.Fog(0x07080c, 12, 38);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 4.2, 11);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 5;
  controls.maxDistance = 18;
  controls.target.set(0, 1.4, 0);

  const amb = new THREE.AmbientLight(0x6a735f, 0.55);
  const key = new THREE.DirectionalLight(COLORS.light, 1.35);
  key.position.set(4, 10, 6);
  key.castShadow = true;
  const rim = new THREE.PointLight(0x6ec4c4, 0.55, 30);
  rim.position.set(-6, 3, -2);
  const spot = new THREE.SpotLight(0xffe6b0, 1.2, 40, Math.PI / 7, 0.4, 1);
  spot.position.set(0, 9, 2);
  spot.target.position.set(0, 0, -1);
  scene.add(amb, key, rim, spot, spot.target);

  // Room
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.9 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(5.8, 6.05, 64),
    new THREE.MeshBasicMaterial({ color: COLORS.gold, side: THREE.DoubleSide, transparent: true, opacity: 0.35 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  scene.add(ring);

  const back = new THREE.Mesh(
    new THREE.BoxGeometry(16, 7, 0.4),
    new THREE.MeshStandardMaterial({ color: COLORS.wall, roughness: 0.85 })
  );
  back.position.set(0, 3.5, -7);
  scene.add(back);

  // Emblem
  const emblem = new THREE.Mesh(
    new THREE.CircleGeometry(0.9, 32),
    new THREE.MeshStandardMaterial({ color: COLORS.gold, metalness: 0.7, roughness: 0.35 })
  );
  emblem.position.set(0, 4.6, -6.75);
  scene.add(emblem);
  const scales = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 1.1, 0.05),
    new THREE.MeshBasicMaterial({ color: 0x111111 })
  );
  scales.position.copy(emblem.position);
  scene.add(scales);

  // Furniture
  const bench = makeDesk(4.2, 1.2, 1.1);
  bench.position.set(0, 0, -4.6);
  scene.add(bench);
  const prosDesk = makeDesk(2.2, 1, 0.9, 0x4a1f1f);
  prosDesk.position.set(-3.4, 0, -0.2);
  scene.add(prosDesk);
  const defDesk = makeDesk(2.2, 1, 0.9, 0x1f2f4a);
  defDesk.position.set(3.4, 0, -0.2);
  scene.add(defDesk);
  const dock = makeDesk(4.6, 1.1, 0.85, 0x2a241c);
  dock.position.set(0, 0, 2.6);
  scene.add(dock);

  // Evidence monolith
  const evidence = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 2.4, 0.25),
    new THREE.MeshStandardMaterial({
      color: 0x0e1624,
      emissive: 0x123040,
      emissiveIntensity: 0.5,
      metalness: 0.4,
      roughness: 0.3,
    })
  );
  evidence.position.set(-6.2, 1.3, -3.2);
  scene.add(evidence);
  const eFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 2.55, 0.05),
    new THREE.MeshBasicMaterial({ color: COLORS.gold })
  );
  eFrame.position.set(-6.2, 1.3, -3.35);
  scene.add(eFrame);

  // Figures
  const figures = {
    judge: makeFigure({ color: COLORS.robe, labelColor: 0xe8d2a0 }),
    prosecution: makeFigure({ color: COLORS.prosecution, labelColor: 0xff6b6b }),
    defense: makeFigure({ color: COLORS.defense, labelColor: 0x7aa2ff }),
    netanyahu: makeFigure({ color: COLORS.accused, labelColor: 0xf0c24b }),
    smotrich: makeFigure({ color: 0x333028, labelColor: 0xf0c24b }),
    "ben-gvir": makeFigure({ color: 0x3a3030, labelColor: 0xf0c24b }),
  };

  figures.judge.position.set(0, 1.1, -4.5);
  figures.prosecution.position.set(-3.4, 0, 0.5);
  figures.defense.position.set(3.4, 0, 0.5);
  figures.netanyahu.position.set(-1.3, 0, 3.1);
  figures.smotrich.position.set(0, 0, 3.1);
  figures["ben-gvir"].position.set(1.3, 0, 3.1);

  Object.values(figures).forEach((f) => scene.add(f));

  const cams = {
    wide: { pos: [0, 4.2, 11], target: [0, 1.4, 0] },
    bench: { pos: [0, 3.2, 2.5], target: [0, 2.2, -4.5] },
    prosecution: { pos: [-1.5, 2.4, 4.5], target: [-3.4, 1.3, 0.5] },
    defense: { pos: [1.5, 2.4, 4.5], target: [3.4, 1.3, 0.5] },
    accused: { pos: [0, 2.6, 7.2], target: [0, 1.2, 3.1] },
    evidence: { pos: [-3.5, 2.8, 1.5], target: [-6.2, 1.5, -3.2] },
  };

  let camGoal = { pos: new THREE.Vector3(...cams.wide.pos), target: new THREE.Vector3(...cams.wide.target) };
  let activeSpeaker = null;
  let convictionPulse = 0;

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight || window.innerHeight * 0.42;
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", resize);
  resize();

  function setCamera(name) {
    const c = cams[name] || cams.wide;
    camGoal.pos.set(...c.pos);
    camGoal.target.set(...c.target);
  }

  function setSpeaker(id) {
    activeSpeaker = id;
    Object.entries(figures).forEach(([key, fig]) => {
      const on = key === id;
      fig.userData.halo.material.opacity = on ? 1 : 0.25;
      fig.scale.setScalar(on ? 1.08 : 1);
    });
  }

  function setConvictionMode(on) {
    convictionPulse = on ? 1 : 0;
    if (on) {
      scene.fog.color.set(0x2a0606);
      rim.color.set(0xc43b3b);
      ["netanyahu", "smotrich", "ben-gvir"].forEach((k) => {
        figures[k].traverse((o) => {
          if (o.isMesh && o.material && o.material.emissive) {
            o.material.emissive = new THREE.Color(0x5a0000);
            o.material.emissiveIntensity = 0.35;
          }
        });
      });
    } else {
      scene.fog.color.set(0x07080c);
      rim.color.set(0x6ec4c4);
      spot.intensity = 1.2;
      ["netanyahu", "smotrich", "ben-gvir"].forEach((k) => {
        figures[k].traverse((o) => {
          if (o.isMesh && o.material && o.material.emissive) {
            o.material.emissive = new THREE.Color(0x000000);
            o.material.emissiveIntensity = 0;
          }
        });
      });
    }
  }

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;
    camera.position.lerp(camGoal.pos, 0.04);
    controls.target.lerp(camGoal.target, 0.04);
    controls.update();

    Object.values(figures).forEach((f, i) => {
      f.position.y += Math.sin(t * 2 + i) * 0.00035;
      if (f.userData.halo) f.userData.halo.rotation.z += 0.01;
    });

    evidence.material.emissiveIntensity = 0.35 + Math.sin(t * 3) * 0.15;
    if (convictionPulse) {
      spot.intensity = 1.2 + Math.sin(t * 6) * 0.4;
    }

    ring.rotation.z = t * 0.05;
    renderer.render(scene, camera);
  }
  animate();

  return { setCamera, setSpeaker, setConvictionMode, resize };
}
