import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("robot-canvas");
const hero = canvas?.closest(".hero");
if (canvas && hero) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.15, 4.2);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  scene.add(new THREE.AmbientLight(0x8ab4c8, 0.55));
  const key = new THREE.DirectionalLight(0x6ee7ff, 1.15);
  key.position.set(3, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xa78bfa, 0.45);
  rim.position.set(-3, 2, -2);
  scene.add(rim);

  const matBody = new THREE.MeshStandardMaterial({
    color: 0x2a3548,
    metalness: 0.45,
    roughness: 0.42,
  });
  const matAccent = new THREE.MeshStandardMaterial({
    color: 0x5ee7ff,
    metalness: 0.55,
    roughness: 0.28,
    emissive: 0x113344,
    emissiveIntensity: 0.15,
  });
  const matEye = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.2,
    roughness: 0.35,
    emissive: 0x0a3a55,
    emissiveIntensity: 0.9,
  });

  const robot = new THREE.Group();

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.42, 0.4), matBody);
  head.position.y = 0.82;
  robot.add(head);

  const eyeGeo = new THREE.BoxGeometry(0.11, 0.09, 0.04);
  const eyeL = new THREE.Mesh(eyeGeo, matEye);
  eyeL.position.set(-0.13, 0.84, 0.21);
  const eyeR = new THREE.Mesh(eyeGeo, matEye);
  eyeR.position.set(0.13, 0.84, 0.21);
  robot.add(eyeL, eyeR);

  const antennaStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.035, 0.22, 10),
    matAccent
  );
  antennaStem.position.set(0, 1.12, 0);
  robot.add(antennaStem);
  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), matAccent);
  antennaTip.position.set(0, 1.26, 0);
  robot.add(antennaTip);

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.38), matBody);
  body.position.y = 0.18;
  robot.add(body);

  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.06), matAccent);
  chest.position.set(0, 0.22, 0.2);
  robot.add(chest);

  function makeArm(xSign) {
    const g = new THREE.Group();
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.32, 0.16), matBody);
    upper.position.y = -0.08;
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.32, 0.13), matAccent);
    lower.position.y = -0.42;
    g.add(upper, lower);
    g.position.set(xSign * 0.48, 0.38, 0);
    return g;
  }
  robot.add(makeArm(-1), makeArm(1));

  function makeLeg(x) {
    const g = new THREE.Group();
    const legMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, 0.2), matBody);
    legMesh.position.y = -0.72;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.28), matAccent);
    foot.position.set(0, -0.96, 0.04);
    g.add(legMesh, foot);
    g.position.set(x, -0.18, 0);
    return g;
  }
  robot.add(makeLeg(-0.17), makeLeg(0.17));

  robot.position.y = -0.05;
  scene.add(robot);

  let t = 0;
  function resize() {
    const w = Math.max(1, Math.floor(canvas.clientWidth));
    const h = Math.max(1, Math.floor(canvas.clientHeight));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(hero);
  resize();

  function tick() {
    requestAnimationFrame(tick);
    if (!reduceMotion) {
      t += 0.014;
      robot.rotation.y = 0.35 + Math.sin(t * 0.65) * 0.38;
      robot.rotation.x = Math.sin(t * 0.42) * 0.07;
      antennaTip.position.y = 1.26 + Math.sin(t * 2.1) * 0.04;
      robot.position.y = -0.05 + Math.sin(t * 1.1) * 0.03;
    }
    renderer.render(scene, camera);
  }
  tick();
}
