
export function SignatureIcon({ size = 24, color = "currentColor" }: any) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M4 5H20V19H4V5Z"
                fill={color}
            />
            <path
                d="M8 15C9.5 12.5 10.5 11.5 11.5 12.5C12.5 13.5 10.5 16.5 12 16.5C13 16.5 14 14.5 15 14.5C16 14.5 16 16 17 16"
                stroke="white"
                strokeWidth="1.4"
                strokeLinecap="round"
            />
            <path
                d="M15.5 7L16.2 8.5L18 8.7L16.7 9.9L17 11.7L15.5 10.8L14 11.7L14.3 9.9L13 8.7L14.8 8.5L15.5 7Z"
                fill="white"
            />
        </svg>
    );
}
