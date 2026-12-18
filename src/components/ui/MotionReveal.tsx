import type { ReactNode } from 'react';

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Renders content immediately visible without SSR opacity:0 traps
 * so sections never appear blank during fast scrolling, slow hydration, or no-JS loads.
 */
export default function MotionReveal({ children, className = '' }: MotionRevealProps) {
  return (
    <div data-motion-reveal className={className}>
      {children}
    </div>
  );
}
