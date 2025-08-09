"use client"; // Obligatoire si vous utilisez des hooks (comme useState, useEffect)

import React from 'react';

export default function ReactSvg({ 
  taille = "24px", 
  color = "#149ECA", 
  className = "", 
  ...props 
}) {
  return (
    <svg
      viewBox="-10.5 -9.45 21 18.9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`} // Fusion des classes
      style={{
        color: color,
        width: taille,
        height: taille,
      }}
      {...props}
    >
      {/* Point central */}
      <circle cx="0" cy="0" r="2" fill="currentColor" />

      {/* Cercles orbitaux */}
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse cx="0" cy="0" rx="10" ry="4.5" />
        <ellipse cx="0" cy="0" rx="10" ry="4.5" transform="rotate(60)" />
        <ellipse cx="0" cy="0" rx="10" ry="4.5" transform="rotate(120)" />
      </g>
    </svg>
  );
}