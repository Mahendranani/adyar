import React from 'react';

export const KalashaIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {/* Pot */}
    <path d="M6 10c0-2 1-4 6-4s6 2 6 4v2c0 4-2 6-6 6s-6-2-6-6v-2z" />
    {/* Base */}
    <path d="M8 20h8" />
    {/* Mango Leaves */}
    <path d="M12 6c-2-2-4-1-4 1 0 2 2 3 4 3s4-1 4-3c0-2-2-3-4-1z" />
    {/* Coconut */}
    <path d="M10 4c0-1.5 1-2.5 2-2.5s2 1 2 2.5" />
    {/* Rupee Symbol inside pot */}
    <path d="M11 12h2M11 14.5h2M13 11c0 0-3 0-3 2s3 2 3 2" strokeWidth="1.5" />
  </svg>
);

export const HundiIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {/* Box */}
    <rect x="4" y="6" width="16" height="14" rx="2" />
    {/* Slot */}
    <path d="M9 10h6" />
    {/* Lock/Hole */}
    <circle cx="12" cy="15" r="1.5" />
    {/* Handle/Top */}
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

export const TempleShikharaIcon = ({ className = "" }) => (
  <svg 
    viewBox="0 0 200 300" 
    fill="currentColor" 
    className={className}
  >
    {/* High-end stylized temple shikhara silhouette */}
    <path d="M100 20 L130 50 L125 55 L135 65 L130 70 L145 85 L140 90 L160 120 L155 125 L180 180 L20 180 L45 125 L40 120 L60 90 L55 85 L70 70 L65 65 L75 55 L70 50 Z" />
    <rect x="30" y="180" width="140" height="80" rx="4" />
    <path d="M80 260 L80 220 A20 20 0 0 1 120 220 L120 260 Z" fill="white" fillOpacity="0.2" />
    <path d="M100 5 L100 20 M95 10 L105 10" stroke="currentColor" strokeWidth="2" />
  </svg>
);
