import { cn } from '@/lib/utils'

export function Sparkle({
  className,
  size = 24,
}: {
  className?: string
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('text-primary', className)}
    >
      <path
        d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Butterfly({
  className,
  size = 40,
}: {
  className?: string
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('text-primary', className)}
    >
      <path
        d="M32 22c-3-8-10-14-18-14-6 0-11 5-9 12 1.6 5.6 8 9 15 10-6 1-11 5-11 11 0 5 4 8 9 7 7-1.4 12-8 14-14 2 6 7 12.6 14 14 5 1 9-2 9-7 0-6-5-10-11-11 7-1 13.4-4.4 15-10 2-7-3-12-9-12-8 0-15 6-18 14Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M32 20v26"
        stroke="oklch(0.32 0.12 345)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M32 20c-1-4-3-7-6-9M32 20c1-4 3-7 6-9"
        stroke="oklch(0.32 0.12 345)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Flower({
  className,
  size = 48,
}: {
  className?: string
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('text-primary', className)}
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="32"
          cy="18"
          rx="9"
          ry="15"
          fill="currentColor"
          opacity="0.9"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="7" fill="oklch(0.93 0.045 345)" />
    </svg>
  )
}

/** Fixed, non-interactive decorative layer with parallax depth: distant blurred flowers, mid butterflies, near sparkles. */
export function FloatingDecor() {
  // Layer 1 — far: small, heavily blurred, faint, slow drift
  const farFlowers = [
    { top: '14%', left: '6%', size: 40, delay: '0s', hue: 'text-lavender' },
    { top: '30%', left: '82%', size: 52, delay: '2s', hue: 'text-primary/60' },
    { top: '68%', left: '14%', size: 46, delay: '4s', hue: 'text-accent' },
    { top: '84%', left: '76%', size: 38, delay: '1s', hue: 'text-lavender' },
  ]
  // Layer 2 — mid: medium, light blur
  const midFlowers = [
    { top: '22%', left: '70%', size: 64, delay: '1.5s', hue: 'text-primary/70' },
    { top: '58%', left: '4%', size: 72, delay: '3.5s', hue: 'text-accent' },
    { top: '90%', left: '40%', size: 58, delay: '0.5s', hue: 'text-primary/60' },
  ]
  // Layer 3 — near: large, sharp, bold
  const nearFlowers = [
    { top: '8%', left: '-2%', size: 96, delay: '0s', hue: 'text-primary' },
    { top: '76%', left: '86%', size: 108, delay: '2.5s', hue: 'text-primary' },
  ]
  const sparkles = [
    { top: '12%', left: '8%', size: 18, delay: '0s' },
    { top: '24%', left: '88%', size: 26, delay: '1.2s' },
    { top: '46%', left: '5%', size: 14, delay: '0.6s' },
    { top: '62%', left: '92%', size: 20, delay: '1.8s' },
    { top: '78%', left: '12%', size: 22, delay: '0.3s' },
    { top: '88%', left: '80%', size: 16, delay: '2.1s' },
    { top: '34%', left: '48%', size: 12, delay: '1.5s' },
  ]
  const butterflies = [
    { top: '18%', left: '80%', size: 44, delay: '0s', opacity: 0.5 },
    { top: '58%', left: '10%', size: 34, delay: '3s', opacity: 0.4 },
    { top: '82%', left: '68%', size: 40, delay: '6s', opacity: 0.35 },
  ]
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Far layer — most distant, blurred and faint */}
      {farFlowers.map((f, i) => (
        <span
          key={`ff-${i}`}
          className="absolute animate-float"
          style={{
            top: f.top,
            left: f.left,
            animationDelay: f.delay,
            filter: 'blur(6px)',
            opacity: 0.18,
          }}
        >
          <Flower size={f.size} className={f.hue} />
        </span>
      ))}
      {/* Mid layer */}
      {midFlowers.map((f, i) => (
        <span
          key={`mf-${i}`}
          className="absolute animate-drift"
          style={{
            top: f.top,
            left: f.left,
            animationDelay: f.delay,
            filter: 'blur(2.5px)',
            opacity: 0.3,
          }}
        >
          <Flower size={f.size} className={f.hue} />
        </span>
      ))}
      {/* Near layer — sharp, closest */}
      {nearFlowers.map((f, i) => (
        <span
          key={`nf-${i}`}
          className="absolute animate-float"
          style={{
            top: f.top,
            left: f.left,
            animationDelay: f.delay,
            opacity: 0.42,
          }}
        >
          <Flower size={f.size} className={f.hue} />
        </span>
      ))}
      {sparkles.map((s, i) => (
        <span
          key={`sp-${i}`}
          className="absolute animate-twinkle"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        >
          <Sparkle size={s.size} className="text-primary/70" />
        </span>
      ))}
      {butterflies.map((b, i) => (
        <span
          key={`bf-${i}`}
          className="absolute animate-drift"
          style={{
            top: b.top,
            left: b.left,
            animationDelay: b.delay,
            opacity: b.opacity,
          }}
        >
          <Butterfly size={b.size} className="text-primary" />
        </span>
      ))}
    </div>
  )
}
