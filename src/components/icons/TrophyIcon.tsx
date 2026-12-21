
export function TrophyIcon({ size = 24, color = "currentColor" }: any) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M9 5H21V12C21 16 18.3 19 15 19C11.7 19 9 16 9 12V5Z"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M9 8H5V11C5 14 7 16 10 16M21 8H25V11C25 14 23 16 20 16"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M15 19V23M11 26H19M12 23H18"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M15 8L16 10L18 10.3L16.5 11.8L16.8 14L15 13L13.2 14L13.5 11.8L12 10.3L14 10L15 8Z"
                fill={color}
            />
        </svg>
    );
}
