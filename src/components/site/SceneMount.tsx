import { lazy, Suspense, useEffect, useState } from "react";

// Three.js ne doit jamais être chargé côté serveur : import différé après hydratation.
const Scene3D = lazy(() => import("./Scene3D"));

export function SceneMount() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <Scene3D />
    </Suspense>
  );
}
