import React from 'react'

interface ProgressRingProps {
  progressRatio: number // 0 to 1
  phaseColor: string
  isUrgent?: boolean
  isComplete?: boolean
  children: React.ReactNode
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progressRatio,
  phaseColor,
  isUrgent = false,
  isComplete = false,
  children,
}) => {
  // SVG dimensions
  const size = 300
  const strokeWidth = 8
  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius

  // strokeDashoffset:
  // when progressRatio is 0 (idle or beginning of phase), full circumference offset means ring is empty.
  // as progressRatio goes from 0 to 1, stroke-dashoffset decreases to 0 (filling the circle).
  const strokeDashoffset = circumference - progressRatio * circumference

  return (
    <div className="relative flex items-center justify-center select-none w-full max-w-[320px] mx-auto aspect-square my-2 sm:my-3">
      {/* Glow behind ring */}
      <div
        className={`absolute inset-4 rounded-full transition-opacity duration-700 blur-2xl pointer-events-none opacity-20 ${
          isComplete ? 'opacity-45 animate-ring-glow' : ''
        }`}
        style={{ backgroundColor: phaseColor }}
        aria-hidden="true"
      />

      <svg
        className="w-full h-full -rotate-90 transform"
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2A2F3A"
          strokeWidth={strokeWidth}
          className="opacity-75"
        />

        {/* Dynamic progress stroke */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={phaseColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-300 ease-linear"
        />
      </svg>

      {/* Clock numbers and phase info centered inside ring */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-transform ${
          isUrgent ? 'animate-pulse-clock' : ''
        }`}
      >
        {children}
      </div>
    </div>
  )
}
