interface ButterflyIconProps {
  className?: string
  color?: string
}

export default function ButterflyIcon({ className = 'w-12 h-12', color = '#3A7575' }: ButterflyIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <rect x="22.5" y="18" width="3" height="16" rx="1.5" fill={color} />
      <circle cx="24" cy="16" r="2.5" fill={color} />
      {/* Antennae */}
      <path d="M24 16C23 14 20 10 17 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24 16C25 14 28 10 31 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Left upper wing */}
      <path d="M22 20C18 16 10 14 8 18C6 22 12 28 22 24" fill={color} />
      {/* Left lower wing */}
      <path d="M22 26C16 28 10 34 12 37C14 40 20 36 22 30" fill={color} opacity="0.8" />
      {/* Right upper wing */}
      <path d="M26 20C30 16 38 14 40 18C42 22 36 28 26 24" fill={color} />
      {/* Right lower wing */}
      <path d="M26 26C32 28 38 34 36 37C34 40 28 36 26 30" fill={color} opacity="0.8" />
    </svg>
  )
}
