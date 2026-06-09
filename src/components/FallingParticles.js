"use client";

import React, { useEffect, useRef } from "react";

export default function FallingParticles() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createLeaf = () => {
      const leaf = document.createElement("div");
      leaf.className = "leaf-particle";

      const startX = Math.random() * window.innerWidth;
      const duration = 5 + Math.random() * 10;
      const size = 8 + Math.random() * 10;
      const opacity = 0.2 + Math.random() * 0.3;

      leaf.style.left = `${startX}px`;
      leaf.style.width = `${size}px`;
      leaf.style.height = `${size * 1.5}px`;
      leaf.style.opacity = opacity;
      leaf.style.animationDuration = `${duration}s`;

      container.appendChild(leaf);

      setTimeout(() => {
        if (container.contains(leaf)) {
          leaf.remove();
        }
      }, duration * 1000);
    };

    const interval = setInterval(createLeaf, 300);

    return () => {
      clearInterval(interval);
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  return <div id="leaf-container" ref={containerRef} />;
}
