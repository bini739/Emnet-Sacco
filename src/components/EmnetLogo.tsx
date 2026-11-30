import React from 'react';

interface EmnetLogoMarkProps {
  className?: string;
}

/**
 * Vector recreation of the Emnet Sacco 'e' emblem:
 * Deep royal blue lowercase 'e' intersected by an upward-sweeping orange-red growth arrow.
 */
export const EmnetLogoMark: React.FC<EmnetLogoMarkProps> = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Royal Cobalt Blue 'e' ring */}
      <path
        d="M84 52C84 31.0132 67.8823 14 48 14C28.1177 14 12 31.0132 12 52C12 72.9868 28.1177 90 48 90C61.6 90 73.4 82.0 79.4 70.2L65.2 63.4C61.5 70.6 55.2 75 48 75C36.9 75 28 65.8 27.2 54H83.8C83.9 53.3 84 52.7 84 52ZM27.6 43C29.4 33.6 37.8 27 48 27C58.2 27 66.6 33.6 68.4 43H27.6Z"
        fill="#1E328A"
      />
      {/* White cutout edge around the sweeping arrow for clean layering */}
      <path
        d="M22 86C14 78 21 63 35 50L50 36L42 30L67 24L59 49L53 42L40 55C29 66 24 76 31 84"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.92"
      />
      {/* Emnet Flame Orange upward growth arrow */}
      <path
        d="M34 89C16 86 11 71 23 56C29 48 39 40 48 33L42 27L66 22L58 46L52 40C42 47 33 56 28 64C23 72 25 81 36 86L34 89Z"
        fill="#E85424"
      />
    </svg>
  );
};
