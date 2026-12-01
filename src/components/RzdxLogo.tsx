export function RzdxBeeMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L34.7 11.5V28.5L20 37L5.3 28.5V11.5L20 3Z"
        stroke="#F59E0B"
        strokeWidth="1.5"
        fill="rgba(245, 158, 11, 0.08)"
      />
      <path
        d="M20 9.5L26 15L20 20.5L14 15L20 9.5Z"
        fill="#FDE68A"
      />
      <path
        d="M10.5 14.5L17.5 19L12 24.5L10.5 14.5Z"
        stroke="#F59E0B"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M29.5 14.5L22.5 19L28 24.5L29.5 14.5Z"
        stroke="#F59E0B"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M20 20.5L24.5 25L20 31.5L15.5 25L20 20.5Z"
        fill="#F59E0B"
      />
    </svg>
  );
}
