import * as THREE from 'three';

// Decorative graphics must never prevent the profile or résumé from rendering.
export function createRenderer() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
    if (!context) return null;
    return new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  } catch {
    return null;
  }
}
