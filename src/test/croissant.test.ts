import { describe, expect, it } from "vitest";
import * as THREE from "three";

import { buildCroissant, seeded } from "@/components/site/croissant";

describe("buildCroissant", () => {
  const group = buildCroissant();

  it("produit un unique maillage dans un groupe", () => {
    const meshes: THREE.Mesh[] = [];
    group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh);
    });
    expect(meshes).toHaveLength(1);
  });

  it("n'émet aucune position/normale/couleur NaN et des indices valides", () => {
    const mesh = group.children[0] as THREE.Mesh;
    const geometry = mesh.geometry as THREE.BufferGeometry;

    for (const name of ["position", "normal", "color"] as const) {
      const attr = geometry.getAttribute(name);
      expect(attr, name).toBeDefined();
      for (let i = 0; i < attr.array.length; i++) {
        expect(Number.isFinite(attr.array[i] as number), `${name}[${i}]`).toBe(true);
      }
    }

    const index = geometry.getIndex();
    expect(index).not.toBeNull();
    const vertexCount = geometry.getAttribute("position").count;
    for (let i = 0; i < (index?.count ?? 0); i++) {
      const idx = index?.getX(i) ?? -1;
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(vertexCount);
    }
  });

  it("tient dans une boîte englobante finie et centrée en X", () => {
    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    expect(Number.isFinite(size.x)).toBe(true);
    expect(size.x).toBeGreaterThan(1); // le croissant est plus large que haut
    expect(size.x).toBeGreaterThan(size.y);
    expect(Math.abs(center.x)).toBeLessThan(size.x * 0.2);
  });
});

describe("seeded", () => {
  it("est déterministe et produit des valeurs dans [0, 1)", () => {
    const a = seeded(79);
    const b = seeded(79);
    for (let i = 0; i < 100; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});
