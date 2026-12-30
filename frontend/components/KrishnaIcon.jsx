
export default function KrishnaIcon({ size = 42, className = "" }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="Madhav Krishna icon"
            role="img"
        >
            {/* Soft halo */}
            <circle
                cx="32"
                cy="32"
                r="29"
                fill="#D6A84F"
                fillOpacity="0.09"
                stroke="#D6A84F"
                strokeOpacity="0.35"
            />

            {/* Peacock feather stem */}
            <path
                d="M34 23C31 15 38 9 46 7"
                stroke="#56A98D"
                strokeWidth="2"
                strokeLinecap="round"
            />

            {/* Peacock feather */}
            <path
                d="M43 17C35 14 37 6 46 5C55 7 55 16 47 20Z"
                fill="#249D8A"
                stroke="#D6A84F"
                strokeWidth="1.2"
            />

            <path
                d="M43 15C42 11 46 9 49 11C52 14 49 17 46 17Z"
                fill="#315FAD"
            />

            <circle cx="46.5" cy="13.5" r="2" fill="#D6A84F" />

            {/* Crown */}
            <path
                d="M19 26L21 15L28 21L32 13L36 21L43 15L45 27Z"
                fill="#D6A84F"
                stroke="#EACB83"
                strokeWidth="1.2"
                strokeLinejoin="round"
            />

            {/* Crown jewel */}
            <circle cx="32" cy="20" r="2" fill="#F5E4B6" />

            {/* Face */}
            <path
                d="M19 28C19 21 25 22 32 22C39 22 45 25 45 32V40C45 49 39 54 32 54C24 54 19 48 19 40Z"
                fill="#B7D5D5"
                stroke="#75AEB0"
                strokeWidth="1.2"
            />

            {/* Hair */}
            <path
                d="M19 30C17 23 22 21 26 23C20 25 21 31 19 34Z"
                fill="#263C53"
            />

            <path
                d="M44 29C48 25 43 21 39 22"
                stroke="#263C53"
                strokeWidth="3"
                strokeLinecap="round"
            />

            {/* Eyes */}
            <path
                d="M24 36C26 34 29 34 30 36"
                stroke="#263C53"
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            <path
                d="M34 36C36 34 39 34 40 36"
                stroke="#263C53"
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            <circle cx="27" cy="36" r="1" fill="#263C53" />
            <circle cx="37" cy="36" r="1" fill="#263C53" />

            {/* Tilak */}
            <path
                d="M32 29L30 34H34Z"
                fill="#D6A84F"
            />

            {/* Gentle smile */}
            <path
                d="M28 43C30 45 34 45 36 43"
                stroke="#496C75"
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            {/* Flute */}
            <path
                d="M10 49L53 35"
                stroke="#D6A84F"
                strokeWidth="3"
                strokeLinecap="round"
            />

            <path
                d="M21 45L21 47M28 42L29 44M36 39L37 41M43 36L44 38"
                stroke="#704D28"
                strokeWidth="1.2"
                strokeLinecap="round"
            />
        </svg>
    );
}
