type ProjectArtworkProps = {
  kind: 'battery' | 'vegetables' | 'chart'
}

function BatteryArtwork() {
  return (
    <svg viewBox="0 0 500 220" role="img" aria-label="Illustration of a battery with a heartbeat line and quantum orbits">
      <ellipse cx="250" cy="182" rx="157" ry="13" fill="#c2185b" opacity=".1" />
      <g fill="none" stroke="#c2185b" strokeWidth="2" opacity=".36">
        <ellipse cx="250" cy="108" rx="185" ry="50" transform="rotate(-13 250 108)" />
        <ellipse cx="250" cy="108" rx="183" ry="46" transform="rotate(24 250 108)" />
      </g>
      <g>
        <rect x="207" y="60" width="87" height="115" rx="22" fill="#fff8fa" stroke="#c2185b" strokeWidth="3" />
        <rect x="232" y="48" width="37" height="15" rx="5" fill="#c2185b" />
        <rect x="222" y="122" width="16" height="38" rx="7" fill="#f4a7b9" />
        <rect x="243" y="103" width="16" height="57" rx="7" fill="#e6d7f5" />
        <rect x="264" y="83" width="16" height="77" rx="7" fill="#c2185b" />
      </g>
      <path d="M50 119h98l16-24 18 49 19-33 14 8h74l15-22 18 41 16-19h122" fill="none" stroke="#a12c61" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="112" cy="71" r="5" fill="#f2bd50" />
      <circle cx="377" cy="67" r="4" fill="#a18ab7" />
      <path d="m389 122 5 10 11 2-8 7 2 11-10-5-9 5 2-11-8-7 11-2z" fill="#f2bd50" />
    </svg>
  )
}

function VegetablesArtwork() {
  return (
    <svg viewBox="0 0 500 220" role="img" aria-label="Illustration of a tomato, cucumber and potato at three freshness stages">
      <path d="M45 178c76-30 139-22 208-4 69-19 129-26 202 4" fill="none" stroke="#7c9a69" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(102 77)">
        <path d="M0 10c-10-15-23-8-20 1 7 2 12 3 20-1 7 6 14 6 20 1 2-10-10-16-20-1z" fill="#6e8d55" />
        <circle cy="48" r="38" fill="#df6e70" />
        <path d="M0 11c-2-9-5-13-7-17M0 11c3-8 8-11 13-13M0 11c-7-5-13-5-18-3" fill="none" stroke="#63814c" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-13" cy="40" r="4" fill="#f59b98" opacity=".8" />
      </g>
      <g transform="translate(247 76) rotate(15)">
        <rect x="-28" y="8" width="56" height="104" rx="28" fill="#88a675" />
        <path d="M-15 33h30M-17 54h34M-16 76h32" stroke="#bdd0a8" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 7c-5-15-2-22 5-28 3 11 3 20-5 28z" fill="#617d4d" />
      </g>
      <g transform="translate(389 110) rotate(-12)">
        <path d="M-38-22c14-25 53-30 71-9 17 20 8 65-10 82-17 17-62 15-70-9-8-22-6-44 9-64z" fill="#d5b87e" />
        <circle cx="-14" cy="-2" r="3" fill="#ad8c58" />
        <circle cx="20" cy="18" r="3" fill="#ad8c58" />
        <circle cx="4" cy="-23" r="3" fill="#ad8c58" />
      </g>
      <path d="M78 187h348" stroke="#c9d6bc" strokeWidth="1" strokeDasharray="4 8" />
      <g fill="#a16378" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600" textAnchor="middle">
        <text x="102" y="211">FRESH</text><text x="247" y="211">SEMI-FRESH</text><text x="389" y="211">ROTTEN</text>
      </g>
    </svg>
  )
}

function ChartArtwork() {
  return (
    <svg viewBox="0 0 500 220" role="img" aria-label="Illustration of a rising pastel candlestick chart with a sparkle">
      <path d="M61 176h382M67 176V39" stroke="#9b8193" strokeWidth="1.5" opacity=".5" />
      <path d="M67 143h375M67 105h375M67 67h375" stroke="#c9b7c5" strokeWidth="1" strokeDasharray="4 7" opacity=".58" />
      <g strokeWidth="3" strokeLinecap="round">
        <path d="M111 136V87" stroke="#c2185b" /><rect x="101" y="101" width="20" height="24" rx="3" fill="#f4a7b9" />
        <path d="M165 145V72" stroke="#88709a" /><rect x="155" y="91" width="20" height="34" rx="3" fill="#d7c7e5" />
        <path d="M219 121V60" stroke="#c2185b" /><rect x="209" y="76" width="20" height="32" rx="3" fill="#f4a7b9" />
        <path d="M273 104V47" stroke="#88709a" /><rect x="263" y="61" width="20" height="29" rx="3" fill="#d7c7e5" />
        <path d="M327 88V36" stroke="#c2185b" /><rect x="317" y="50" width="20" height="28" rx="3" fill="#f4a7b9" />
        <path d="M381 73V24" stroke="#88709a" /><rect x="371" y="36" width="20" height="25" rx="3" fill="#d7c7e5" />
      </g>
      <path d="m94 129 60-13 57-21 56-3 56-24 61-16" fill="none" stroke="#c2185b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="384" cy="51" r="24" fill="#fff1b8" opacity=".9" />
      <path d="m384 34 5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#c2185b" />
    </svg>
  )
}

export default function ProjectArtwork({ kind }: ProjectArtworkProps) {
  if (kind === 'battery') return <BatteryArtwork />
  if (kind === 'vegetables') return <VegetablesArtwork />
  return <ChartArtwork />
}
