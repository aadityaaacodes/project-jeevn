import type { ReactNode } from 'react';

interface ProgressRingProps {
  size?: number;
  radius?: number;
  strokeWidth?: number;
  value: number;
  max: number;
  color: string;
  trackColor?: string;
  ariaLabel: string;
  children: ReactNode;
}

export default function ProgressRing({
  size = 112,
  radius = 45,
  strokeWidth = 10,
  value,
  max,
  color,
  trackColor = '#EFEDF3',
  ariaLabel,
  children,
}: ProgressRingProps) {
  const viewBoxSize = size;
  const center = viewBoxSize / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(1, Math.max(0, max > 0 ? value / max : 0));
  const offset = circumference * (1 - ratio);

  return (
    <div
      className="relative shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <svg
        className="-rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        aria-hidden="true"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 280ms cubic-bezier(0.2, 0, 0, 1)',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-gutter-xs">
        {children}
      </div>
    </div>
  );
}
