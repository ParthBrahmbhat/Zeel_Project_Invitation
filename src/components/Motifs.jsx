import { motion } from 'framer-motion';

export function GaneshMotif({ className = 'size-24' }) {
  return (
    <motion.svg
      viewBox="0 0 120 130"
      fill="none"
      aria-hidden="true"
      className={className}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Subtle halo */}
      <circle
        cx="60"
        cy="66"
        r="52"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Mukut / Crown */}
      <motion.path
        d="M48 34 C52 20, 68 20, 72 34 C65 30, 55 30, 48 34 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7 }}
      />
      <circle cx="60" cy="17" r="2.8" fill="currentColor" />
      {/* Tilak */}
      <path
        d="M60 36 L60 45 M56 40 C58 42, 62 42, 64 40"
        stroke="#6e1423"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Left & Right Ears */}
      <motion.path
        d="M42 46 C26 42, 22 64, 34 74 C39 77, 44 72, 45 64"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      />
      <motion.path
        d="M78 46 C94 42, 98 64, 86 74 C81 77, 76 72, 75 64"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      />
      {/* Trunk calligraphy curve */}
      <motion.path
        d="M45 48 C52 44, 68 44, 74 51 C76 62, 68 68, 60 72 C53 76, 48 86, 54 96 C59 104, 71 102, 73 94 C74 90, 70 87, 67 89"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      />
      {/* Eyes */}
      <path
        d="M49 52 Q53 50 56 53 M64 53 Q67 50 71 52"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Lotus base */}
      <motion.path
        d="M34 108 Q60 118 86 108 M44 114 Q60 121 76 114"
        stroke="#6e1423"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      />
    </motion.svg>
  );
}

export function CornerFlourish({ position = 'tl' }) {
  const rotateMap = {
    tl: 'rotate-0 top-3 left-3',
    tr: 'rotate-90 top-3 right-3',
    br: 'rotate-180 bottom-3 right-3',
    bl: '-rotate-90 bottom-3 left-3',
  };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute size-8 text-gold/70 sm:size-10 ${rotateMap[position]}`}
    >
      <path
        d="M4 40 L4 10 C4 6.686 6.686 4 10 4 L40 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10 26 L10 12 C10 10.895 10.895 10 12 10 L26 10"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="10" cy="10" r="2.2" fill="#6e1423" />
    </svg>
  );
}

export function ToranHeader() {
  return (
    <div
      className="mx-auto flex w-full max-w-md items-center justify-center gap-1 overflow-hidden opacity-85"
      aria-hidden="true"
    >
      {Array.from({ length: 7 }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 36 22"
          className="h-5 w-8 shrink-0 text-maroon"
          fill="none"
        >
          <path
            d="M1 2 Q18 18 35 2"
            stroke="#c59b38"
            strokeWidth="1.5"
            fill="rgba(110, 20, 35, 0.14)"
          />
          <circle cx="18" cy="14" r="2.6" fill="#6e1423" />
          <circle cx="18" cy="19" r="1.4" fill="#c59b38" />
        </svg>
      ))}
    </div>
  );
}
