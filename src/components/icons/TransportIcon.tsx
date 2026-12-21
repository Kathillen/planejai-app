
export function TransportIcon({ size = 24, color = "currentColor" }: any) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M5 11L6.5 6.5C6.8 5.6 7.6 5 8.5 5H15.5C16.4 5 17.2 5.6 17.5 6.5L19 11"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M3 13C3 11.9 3.9 11 5 11H19C20.1 11 21 11.9 21 13V17H3V13Z"
                stroke={color}
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="M6 17V19M18 17V19M3 14H5M19 14H21"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
            />
            <circle cx="7" cy="14" r="1" fill={color} />
            <circle cx="17" cy="14" r="1" fill={color} />
        </svg>
    );
}
