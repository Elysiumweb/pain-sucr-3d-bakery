import * as THREE from "three";

const TAU = Math.PI * 2;

/** Générateur pseudo-aléatoire à graine fixe : mêmes cristaux à chaque visite. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Croissant procédural, construit en local : un tube effilé balayé le long d'un
 * arc de lune, avec des crêtes de feuilletage, des teintes de cuisson par
 * vertex (pointes plus toastées) et une section légèrement aplatie.
 * Aucun asset externe n'est chargé.
 */
export function buildCroissant(): THREE.Group {
  const T_SEG = 120; // sections le long de l'arc
  const P_SEG = 28; // points autour de la section
  const ARC_R = 1.5; // rayon de l'arc de lune
  const SWEEP = 2.15; // ouverture de la lune (radians)
  const R_MAX = 0.42; // épaisseur maximale au centre
  const FLATTEN = 0.8; // section écrasée verticalement
  const TIP_DROP = 0.34; // chute des pointes
  const RIDGES = 6; // nombre de bosses de feuilletage

  const spine = (t: number, out = new THREE.Vector3()) => {
    const theta = (t - 0.5) * SWEEP;
    const tip = Math.pow(Math.abs(2 * t - 1), 2.4);
    return out.set(
      ARC_R * Math.sin(theta),
      -TIP_DROP * tip,
      -ARC_R * (Math.cos(theta) - Math.cos(SWEEP / 2)),
    );
  };

  const radius = (t: number) => {
    const envelope = Math.pow(Math.sin(Math.PI * t), 0.7);
    const ridges = 1 + 0.075 * Math.cos((t - 0.5) * Math.PI * RIDGES);
    return Math.max(R_MAX * envelope * ridges, 0.012);
  };

  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const cLight = new THREE.Color("#e2a55c"); // croûte dorée claire
  const cMid = new THREE.Color("#bd7a34"); // brun biscuit
  const cDark = new THREE.Color("#6f3a12"); // pointes toastées
  const rnd = seeded(11);
  const ringTint = Array.from({ length: T_SEG + 1 }, () => 0.82 + rnd() * 0.32);

  const p = new THREE.Vector3();
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const side = new THREE.Vector3();
  const vert = new THREE.Vector3();
  const offset = new THREE.Vector3();
  const vertex = new THREE.Vector3();
  const color = new THREE.Color();

  for (let i = 0; i <= T_SEG; i++) {
    const t = i / T_SEG;
    spine(t, p);
    spine(Math.max(0, t - 0.001), pA);
    spine(Math.min(1, t + 0.001), pB);
    tan.subVectors(pB, pA).normalize();
    // "side" : horizontale, perpendiculaire à la tangente
    side.set(tan.z, 0, -tan.x);
    if (side.lengthSq() < 1e-8) side.set(1, 0, 0);
    side.normalize();
    // "vert" : verticale locale de la section
    vert.crossVectors(tan, side).normalize();

    const r = radius(t);
    const tipToast = Math.pow(Math.abs(2 * t - 1), 2.1);
    const valley = 0.5 - 0.5 * Math.cos((t - 0.5) * Math.PI * RIDGES); // 1 dans les creux
    const tint = ringTint[i] ?? 1;

    for (let j = 0; j <= P_SEG; j++) {
      const phi = (j / P_SEG) * TAU;
      const cos = Math.cos(phi);
      const sin = Math.sin(phi);

      offset
        .copy(side)
        .multiplyScalar(cos * r)
        .addScaledVector(vert, sin * r * FLATTEN);
      vertex.copy(p).add(offset);
      positions.push(vertex.x, vertex.y, vertex.z);

      const normal =
        offset.lengthSq() > 1e-10 ? offset.clone().normalize() : new THREE.Vector3(0, 1, 0);
      normals.push(normal.x, normal.y, normal.z);

      // Teinte : dorée au centre → brune dans les creux du feuilletage →
      // profondément toastée aux pointes ; dessous légèrement assombri.
      color
        .copy(cLight)
        .lerp(cMid, 0.35 + 0.55 * valley)
        .lerp(cDark, tipToast * 0.72);
      color.multiplyScalar(tint * (normal.y < 0 ? 0.82 + 0.18 * (1 + normal.y) : 1));
      colors.push(color.r, color.g, color.b);
    }
  }

  for (let i = 0; i < T_SEG; i++) {
    for (let j = 0; j < P_SEG; j++) {
      const a = i * (P_SEG + 1) + j;
      const b = a + P_SEG + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  const material = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.46,
    metalness: 0,
    clearcoat: 0.5, // glaçage / brillance de la dorure
    clearcoatRoughness: 0.45,
    sheen: 0.6,
    sheenColor: new THREE.Color("#ffe0b0"),
    envMapIntensity: 1.15,
  });

  const mesh = new THREE.Mesh(geometry, material);
  const group = new THREE.Group();
  group.add(mesh);
  return group;
}
