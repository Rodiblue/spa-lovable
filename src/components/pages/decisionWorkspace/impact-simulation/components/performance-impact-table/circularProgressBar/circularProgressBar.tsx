import React from 'react';
import styles from './circularProgressBar.module.scss';

interface CircularProgressBarProps {
  value: number;  // Value to display (before percentage)
  radius: number; // Inner circle radius
}

const CircularProgressBar: React.FC<CircularProgressBarProps> = ({ value, radius }) => {
  const strokeWidth = 20;
  const circleCxCy = radius+20;
  const svgSize = 2*circleCxCy;
  const circumference = 2 * Math.PI * radius;
  const cappedValue = Math.min(value, 1);
  const cappedOffset = circumference - cappedValue * circumference;
  const coverValue = Math.min(value, 0.3);
  const coverOffset = circumference - coverValue * circumference;
  let excessValue = 0;
  if (value > 1 && value < 2) {
    excessValue = value - 1;
  } else if (value >= 2) {
    excessValue = 1;
  }
  const excessOffset = circumference - excessValue * circumference;

  return (
    <div className={styles['circular-progress-svg']}>
        <svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`}>
            <defs>
                {/* Gradient for the progress path */}
                <linearGradient id="progress-gradient" x1="0" y1="0.5" x2="1" y2="0.5">
                    <stop offset="0%" stopColor="#0ED9A9" />
                    <stop offset="70%" stopColor="#0ED9A9" />
                    <stop offset="100%" stopColor="#80FF00" />
                </linearGradient>

                {/* Shadow filter */}
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#2A413B1A" />
                    <feDropShadow dx="0" dy="9" stdDeviation="4.5" floodColor="#2A413B17" />
                    <feDropShadow dx="0" dy="21" stdDeviation="6" floodColor="#2A413B0D" />
                    <feDropShadow dx="0" dy="37" stdDeviation="7.5" floodColor="#2A413B03" />
                    <feDropShadow dx="0" dy="57" stdDeviation="8" floodColor="#2A413B00" />
                </filter>
            </defs>

            {/* Base trail circle */}
            <circle
                className={styles['progress-trail']}
                cx={circleCxCy}
                cy={circleCxCy}
                r={radius}
                strokeWidth={strokeWidth}
                fill="none"
                filter="url(#shadow)"
            />
            {/* Main progress path up to 100% */}
            <circle
                className={styles['progress-path']}
                cx={circleCxCy}
                cy={circleCxCy}
                r={radius}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={cappedOffset}
                stroke="url(#progress-gradient)"
            />
            {/* Progress path that hides main progress path's gradient at 0-20% */}
            <circle
                className={styles['progress-path']}
                cx={circleCxCy}
                cy={circleCxCy}
                r={radius}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={coverOffset}
                stroke="#0ED9A9"
            />
            {/* Overlay path for values exceeding 100% */}
            {excessValue > 0 && (
                <circle
                    className={styles['progress-path']}
                    cx={circleCxCy}
                    cy={circleCxCy}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={excessOffset} // Extends beyond 100%
                    stroke="#80FF00" // Color for overflow
                />
            )}

            <text x="50%" y="50%" textAnchor="middle" dy=".3em" className={styles['progress-text']}>
                {(value * 100).toFixed(2)}%
            </text>
        </svg>
    </div>
  );
};

export default CircularProgressBar;
