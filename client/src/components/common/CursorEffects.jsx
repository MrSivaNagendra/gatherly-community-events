import { useEffect } from 'react';
export default function CursorEffects() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cursor = document.createElement('div'); cursor.className = 'custom-cursor'; document.body.appendChild(cursor); let last = 0;
    const move = (event) => { cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`; const now = performance.now(); if (now - last > 45) { last = now; const particle = document.createElement('i'); particle.className = 'cursor-particle'; particle.style.left = `${event.clientX}px`; particle.style.top = `${event.clientY}px`; particle.style.setProperty('--drift', `${(Math.random() - .5) * 45}px`); document.body.appendChild(particle); setTimeout(() => particle.remove(), 900); } };
    const down = () => cursor.classList.add('pressed'); const up = () => cursor.classList.remove('pressed'); window.addEventListener('pointermove', move); window.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
    return () => { cursor.remove(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); document.querySelectorAll('.cursor-particle').forEach((item) => item.remove()); };
  }, []); return null;
}
