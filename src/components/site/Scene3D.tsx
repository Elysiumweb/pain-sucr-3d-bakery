import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles, useGLTF } from "@react-three/drei";
import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import croissantModel from "@/assets/models/croissant.glb.asset.json";

/**
 * Pose du croissant pour chaque section marquée [data-stage], dans l'ordre de la page.
 * x / y : fraction de la demi-largeur / demi-hauteur de l'écran. s : taille relative.
 */
type Pose = { x: number; y: number; s: number; rx: number; ry: number; rz: number };

const POSES_DESKTOP: Pose[] = [
  { x: 0.42, y: 0.2, s: 0.92, rx: 0.95, ry: -0.35, rz: -0.22 }, // accueil
  { x: -0.5, y: 0.0, s: 0.86, rx: 0.6, ry: 0.9, rz: 0.3 }, // la maison
  { x: 0.66, y: 0.56, s: 0.42, rx: 1.15, ry: 2.2, rz: -0.4 }, // la vitrine
  { x: 0.0, y: 0.02, s: 0.95, rx: 0.8, ry: 3.6, rz: 0.15 }, // avis
  { x: -0.98, y: -0.88, s: 0.62, rx: 1.0, ry: 4.9, rz: -0.3 }, // infos
];

const POSES_MOBILE: Pose[] = [
  { x: 0.5, y: 0.5, s: 0.66, rx: 0.95, ry: -0.35, rz: -0.22 },
  { x: 0.72, y: 0.66, s: 0.6, rx: 0.6, ry: 0.9, rz: 0.3 },
  { x: -0.78, y: 0.72, s: 0.55, rx: 1.15, ry: 2.2, rz: -0.4 },
  { x: 0.0, y: 0.0, s: 1.0, rx: 0.8, ry: 3.6, rz: 0.15 },
  { x: 0.85, y: -0.92, s: 0.6, rx: 1.0, ry: 4.9, rz: -0.3 },
];

const FLOAT_AMPLITUDE = 0.05;
const FOLLOW_SPEED = 3.2;
const SPIN_PER_PIXEL = 0.0009;
const SUGAR_COUNT = 38;

const pointer = { x: 0, y: 0 };

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Position continue dans la page : 0 = première section, 1 = deuxième, etc. */
function readStage(): number {
  const els = document.querySelectorAll<HTMLElement>("[data-stage]");
  const vh = window.innerHeight;
  let f = 0;
  for (let i = 1; i < els.length; i++) {
    const el = els[i];
    if (!el) continue;
    const top = el.getBoundingClientRect().top;
    f += smooth(clamp01((vh * 0.9 - top) / (vh * 0.75)));
  }
  return f;
}

function poseAt(poses: Pose[], f: number): Pose {
  const last = poses.length - 1;
  const i = Math.min(last, Math.max(0, Math.floor(f)));
  const a = poses[i];
  const b = poses[Math.min(last, i + 1)];
  if (!a || !b) return { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0 };
  const t = clamp01(f - i);
  const mix = (k: keyof Pose) => a[k] + (b[k] - a[k]) * t;
  return { x: mix("x"), y: mix("y"), s: mix("s"), rx: mix("rx"), ry: mix("ry"), rz: mix("rz") };
}

function Croissant({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(croissantModel.url, false, true);
  const group = useRef<THREE.Group>(null);

  // Clone normalisé : centré, 1 unité de large.
  const { model, offset, unit } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const k = 1 / Math.max(size.x, 0.0001);
    return { model: clone, offset: center.multiplyScalar(-k), unit: k };
  }, [scene]);

  useLayoutEffect(() => {
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.envMapIntensity = 1.15;
      if (mat.normalScale) mat.normalScale.set(1.25, 1.25);
    });
  }, [model]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const { width: vw, height: vh } = state.viewport;
    const mobile = state.size.width < 768;
    const pose = poseAt(mobile ? POSES_MOBILE : POSES_DESKTOP, readStage());
    const base = mobile ? vw * 0.82 : Math.min(vw * 0.46, vh * 0.85);
    const time = state.clock.elapsedTime;

    const tx = (pose.x * vw) / 2;
    const ty = (pose.y * vh) / 2 + Math.sin(time * 0.8) * FLOAT_AMPLITUDE * base;
    const ts = pose.s * base;
    const d = THREE.MathUtils.damp;

    g.position.x = d(g.position.x, tx, FOLLOW_SPEED, dt);
    g.position.y = d(g.position.y, ty, FOLLOW_SPEED, dt);
    g.scale.setScalar(d(g.scale.x, ts, FOLLOW_SPEED, dt));
    g.rotation.x = d(g.rotation.x, pose.rx - pointer.y * 0.18, FOLLOW_SPEED, dt);
    g.rotation.y = d(
      g.rotation.y,
      pose.ry + pointer.x * 0.3 + window.scrollY * SPIN_PER_PIXEL + Math.sin(time * 0.4) * 0.12,
      FOLLOW_SPEED,
      dt,
    );
    g.rotation.z = d(g.rotation.z, pose.rz, FOLLOW_SPEED, dt);
  });

  return (
    <group ref={group} scale={0.001}>
      <primitive object={model} position={offset} scale={unit} />
    </group>
  );
}

/** Générateur pseudo-aléatoire à graine fixe : mêmes cristaux à chaque visite. */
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

/** Morceaux de sucre qui flottent et défilent en parallaxe. */
function SugarCubes() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 3, 0.14), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const cubes = useMemo(() => {
    const rnd = seeded(79);
    return Array.from({ length: SUGAR_COUNT }, () => ({
      x: rnd() * 2 - 1,
      y: rnd(),
      z: -5 + rnd() * 6,
      size: 0.07 + rnd() * 0.16,
      spin: 0.15 + rnd() * 0.5,
      phase: rnd() * Math.PI * 2,
      drift: 0.6 + rnd() * 1.2,
    }));
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const { width: vw, height: vh } = state.viewport;
    const time = state.clock.elapsedTime;
    const span = vh * 2.4;
    const scroll = window.scrollY * 0.0022;
    cubes.forEach((c, i) => {
      // Plus le cristal est proche, plus il défile vite.
      const depth = 1 + (c.z + 5) * 0.12;
      const raw = c.y * span + scroll * c.drift * depth + time * 0.04 * c.drift;
      const y = (((raw % span) + span) % span) - span / 2;
      dummy.position.set(c.x * vw * 0.75 * depth, y, c.z);
      dummy.rotation.set(time * c.spin + c.phase, time * c.spin * 0.7 + c.phase, c.phase);
      dummy.scale.setScalar(c.size);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, SUGAR_COUNT]} frustumCulled={false}>
      <meshPhysicalMaterial
        color="#fffaf0"
        roughness={0.32}
        metalness={0}
        clearcoat={0.6}
        clearcoatRoughness={0.4}
        sheen={1}
        sheenColor="#f1d9b0"
      />
    </instancedMesh>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Scene3D() {
  const [ready, setReady] = useState(false);
  const markReady = useMemo(() => () => setReady(true), []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10"
      {...(ready ? { "data-scene-ready": "true" } : {})}
    >
      <SceneBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 10], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          style={{ pointerEvents: "none" }}
        >
          <ambientLight intensity={0.55} color="#fff1dc" />
          <directionalLight position={[4, 6, 6]} intensity={2.6} color="#ffe2b8" />
          <directionalLight position={[-6, -2, 3]} intensity={0.7} color="#ffd0c0" />
          <Environment resolution={256}>
            <Lightformer intensity={2.4} color="#fff3df" position={[0, 6, 2]} scale={[12, 12, 1]} rotation-x={Math.PI / 2} />
            <Lightformer intensity={1.6} color="#ffc98a" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[14, 4, 1]} />
            <Lightformer intensity={1.2} color="#fff" position={[6, 0, 3]} rotation-y={-Math.PI / 2} scale={[14, 3, 1]} />
            <Lightformer intensity={0.6} color="#d98a4a" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[12, 12, 1]} />
          </Environment>

          <SugarCubes />
          <Sparkles count={70} scale={[16, 9, 6]} size={2.6} speed={0.25} opacity={0.6} color="#d9a24a" />

          <Suspense fallback={null}>
            <Croissant onReady={markReady} />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}

useGLTF.preload(croissantModel.url, false, true);
