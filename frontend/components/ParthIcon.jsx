
export default function ParthIcon({ size = 42, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Parth Arjuna icon"
    >
      {/* Outer circle */}
      <circle cx="32" cy="32" r="30" fill="#26364A" />
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="#D6B779"
        strokeWidth="1.5"
      />

      {/* Hair */}
      <path
        d="M15 29C13 17 21 9 32 9C44 9 51 18 49 30L47 43H17L15 29Z"
        fill="#211C20"
      />

      {/* Headband */}
      <path
        d="M15 23C25 18 39 18 49 23L48 29C38 25 26 25 16 29L15 23Z"
        fill="#C69A52"
        stroke="#E8C987"
        strokeWidth="1"
      />
      <circle cx="32" cy="23" r="3" fill="#F1D49A" />

      {/* Face */}
      <path
        d="M19 27C19 21 24 17 32 17C40 17 45 21 45 27V37C45 46 39 52 32 52C25 52 19 46 19 37V27Z"
        fill="#B87950"
      />

      {/* Jaw and facial details */}
      <path
        d="M23 40C26 46 38 46 41 40"
        stroke="#75432F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M24 32H29M35 32H40"
        stroke="#29201E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="27" cy="34" r="1.5" fill="#171717" />
      <circle cx="37" cy="34" r="1.5" fill="#171717" />
      <path
        d="M32 34L30 40H34"
        stroke="#75432F"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Neck */}
      <path d="M27 48V55H37V48" fill="#A96645" />

      {/* Armour */}
      <path
        d="M16 59C17 51 23 49 27 48L32 53L37 48C43 49 48 52 49 59H16Z"
        fill="#A8793E"
        stroke="#E5C17E"
        strokeWidth="1.2"
      />
      <path
        d="M25 51L32 57L39 51"
        stroke="#E8C987"
        strokeWidth="1.5"
      />

      {/* Bow */}
      <path
        d="M49 13C59 24 59 42 49 53"
        stroke="#E6C17B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M49 13L49 53"
        stroke="#F1E0B8"
        strokeWidth="1"
      />

      {/* Arrow */}
      <path
        d="M46 17L54 11M46 17L46 12M46 17L51 17"
        stroke="#E6C17B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
