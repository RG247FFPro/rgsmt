import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Deterministic random so the world looks the same on every visit.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SKY = 0x1c1040;
const PALETTE = {
  grass: [0xc8323a, 0xb52b33, 0xd94550],
  dirt: [0x7a5235, 0x6e482d],
  stone: [0x7d8088, 0x6c6f78, 0x8a8d95],
  wood: [0x5a2440],
  leaves: [0xa8242c, 0xc43a3a, 0x8c1f28],
  ores: [0x5ee6e0, 0xf5c542, 0x3ddc84, 0xe0453a, 0xb48cf2],
} as const;

type Voxel = { x: number; y: number; z: number; color: number };

function pick(list: readonly number[], rand: () => number): number {
  return list[Math.floor(rand() * list.length)] ?? 0xffffff;
}

function buildIsland(radius: number, rand: () => number): Voxel[] {
  const voxels: Voxel[] = [];
  const treeSpots: Array<{ x: number; y: number; z: number }> = [];
  for (let x = -radius; x <= radius; x++) {
    for (let z = -radius; z <= radius; z++) {
      const d = Math.sqrt(x * x + z * z);
      if (d > radius + 0.3 - rand() * 0.9) continue;
      const top = Math.round(Math.sin(x * 0.9) * 0.5 + Math.cos(z * 0.8) * 0.5 + rand() * 0.4);
      const depth = Math.max(1, Math.round((radius - d) * 1.15 + rand()));
      voxels.push({ x, y: top, z, color: pick(PALETTE.grass, rand) });
      for (let i = 1; i <= depth; i++) {
        const isOre = i > 2 && rand() < 0.07;
        const color = isOre
          ? pick(PALETTE.ores, rand)
          : i <= 2
            ? pick(PALETTE.dirt, rand)
            : pick(PALETTE.stone, rand);
        voxels.push({ x, y: top - i, z, color });
      }
      if (d < radius - 1.5 && rand() < 0.08) treeSpots.push({ x, y: top, z });
    }
  }
  for (const spot of treeSpots.slice(0, 3)) {
    const height = 3 + Math.floor(rand() * 2);
    for (let i = 1; i <= height; i++) {
      voxels.push({ x: spot.x, y: spot.y + i, z: spot.z, color: pick(PALETTE.wood, rand) });
    }
    for (let lx = -2; lx <= 2; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        for (let ly = 0; ly <= 2; ly++) {
          const reach = ly === 2 ? 1 : 2;
          if (Math.abs(lx) > reach || Math.abs(lz) > reach) continue;
          if (Math.abs(lx) === reach && Math.abs(lz) === reach && rand() < 0.6) continue;
          if (lx === 0 && lz === 0 && ly === 0) continue;
          voxels.push({
            x: spot.x + lx,
            y: spot.y + height + ly,
            z: spot.z + lz,
            color: pick(PALETTE.leaves, rand),
          });
        }
      }
    }
  }
  return voxels;
}

function pixelTexture(rand: () => number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 16; y++) {
        const v = 185 + Math.floor(rand() * 70);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestMipmapLinearFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const ISLANDS = [
  { radius: 5, pos: [-13, -1, -6], speed: 0.5 },
  { radius: 4, pos: [12, 3, -10], speed: 0.65 },
  { radius: 3, pos: [3, -9, -2], speed: 0.8 },
  { radius: 3, pos: [-5, 9, -14], speed: 0.55 },
  { radius: 6, pos: [20, -12, -22], speed: 0.4 },
  { radius: 4, pos: [-22, -14, -18], speed: 0.6 },
  { radius: 2, pos: [-2, 3, -24], speed: 0.9 },
] as const;

// Used only when WebGL is unavailable (for example hardware acceleration switched off)
const FALLBACK_BLOCKS = (() => {
  const rand = seeded(77);
  const colors = ["#c8323a", "#7a5235", "#7d8088", "#5ee6e0", "#f5c542", "#a8242c", "#b48cf2"];
  return Array.from({ length: 22 }, (_, index) => ({
    left: rand() * 96,
    top: rand() * 92,
    size: 28 + Math.floor(rand() * 60),
    color: colors[index % colors.length] ?? "#c8323a",
    delay: rand() * 7,
    duration: 6 + rand() * 6,
  }));
})();

export default function VoxelBackground() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [noWebgl, setNoWebgl] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
    } catch {
      setNoWebgl(true); // no WebGL: drifting CSS blocks instead
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const rand = seeded(20261225);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(SKY);
    scene.fog = new THREE.Fog(SKY, 30, 90);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.5, 120);
    camera.position.set(0, 0, 24);

    scene.add(new THREE.HemisphereLight(0xcfe2ff, 0x2a2050, 2.6));
    const sun = new THREE.DirectionalLight(0xfff1d0, 3.2);
    sun.position.set(8, 14, 10);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x4de0ff, 0.9);
    rim.position.set(-10, -4, -6);
    scene.add(rim);

    const texture = pixelTexture(rand);
    const cube = new THREE.BoxGeometry(1, 1, 1);
    const blockMaterial = new THREE.MeshLambertMaterial({ map: texture });
    const disposables: Array<{ dispose: () => void }> = [texture, cube, blockMaterial];

    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    const islands = ISLANDS.map((cfg, index) => {
      const voxels = buildIsland(cfg.radius, rand);
      const mesh = new THREE.InstancedMesh(cube, blockMaterial, voxels.length);
      voxels.forEach((v, i) => {
        matrix.makeTranslation(v.x, v.y, v.z);
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, color.setHex(v.color));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      const group = new THREE.Group();
      group.add(mesh);
      group.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      group.rotation.y = rand() * Math.PI;
      scene.add(group);
      return { group, baseY: cfg.pos[1], speed: cfg.speed, phase: index * 1.7 };
    });

    // Loose ore blocks drifting between the islands
    const ores = Array.from({ length: 16 }, () => {
      const hex = pick(PALETTE.ores, rand);
      const material = new THREE.MeshLambertMaterial({
        map: texture,
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.35,
      });
      disposables.push(material);
      const mesh = new THREE.Mesh(cube, material);
      const size = 0.5 + rand() * 0.9;
      mesh.scale.setScalar(size);
      mesh.position.set((rand() - 0.5) * 44, (rand() - 0.5) * 34, -rand() * 26 + 6);
      scene.add(mesh);
      return {
        mesh,
        baseY: mesh.position.y,
        spin: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5),
        phase: rand() * 6,
      };
    });

    // Square stars and a square moon
    const starPositions = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      starPositions[i * 3] = (rand() - 0.5) * 220;
      starPositions[i * 3 + 1] = (rand() - 0.5) * 160;
      starPositions[i * 3 + 2] = -60 - rand() * 40;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 2.2,
      sizeAttenuation: false,
      fog: false,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    const moonGeometry = new THREE.PlaneGeometry(9, 9);
    const moonMaterial = new THREE.MeshBasicMaterial({ color: 0xe8ecff, fog: false });
    const moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.set(26, 24, -80);
    scene.add(moon);
    disposables.push(starGeometry, starMaterial, moonGeometry, moonMaterial);

    const pointer = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const resize = () => {
      const width = host.clientWidth || window.innerWidth;
      const height = host.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Narrow phones: pull back so the islands stay in frame
      camera.position.z = camera.aspect < 0.8 ? 34 : 24;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const draw = (time: number) => {
      const t = time / 1000;
      for (const island of islands) {
        island.group.position.y = island.baseY + Math.sin(t * island.speed + island.phase) * 0.6;
        island.group.rotation.y += 0.0012 * island.speed;
      }
      for (const ore of ores) {
        ore.mesh.rotation.x += ore.spin.x * 0.02;
        ore.mesh.rotation.y += ore.spin.y * 0.02;
        ore.mesh.rotation.z += ore.spin.z * 0.02;
        ore.mesh.position.y = ore.baseY + Math.sin(t * 0.7 + ore.phase) * 0.8;
      }
      const scroll = window.scrollY * 0.004;
      camera.position.x += (pointer.x * 2.2 + Math.sin(t * 0.15) * 1.5 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 1.4 - scroll - camera.position.y) * 0.04;
      camera.lookAt(0, -scroll * 0.6, -8);
      renderer.render(scene, camera);
    };

    let frame = 0;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) {
        draw(0); // one still frame
      } else {
        frame = requestAnimationFrame(loop);
      }
    };
    start();
    host.dataset["sceneReady"] = "true";
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      for (const item of disposables) item.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={hostRef} className="absolute inset-0 [&>canvas]:block [&>canvas]:size-full">
      {noWebgl && (
        <div data-testid="voxel-fallback" className="absolute inset-0 overflow-hidden">
          {FALLBACK_BLOCKS.map((block, index) => (
            <span
              key={index}
              className="voxel-float absolute rounded-xs border-2 border-black/30"
              style={{
                left: `${block.left}%`,
                top: `${block.top}%`,
                width: block.size,
                height: block.size,
                backgroundColor: block.color,
                animationDelay: `${-block.delay}s`,
                animationDuration: `${block.duration}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
