export default function KiashoLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-[#07080B] shadow-gold-sm ${className}`}
    >
      <svg viewBox="0 0 36 36" fill="none" className="h-5 w-5">
        <path
          d="M9 8.5C9 7.12 10.12 6 11.5 6H15.2L22.5 18L15.2 30H11.5C10.12 30 9 28.88 9 27.5V8.5Z"
          fill="currentColor"
        />
        <path
          d="M21.2 18L28.5 7.5H24.2L17.6 18L24.2 28.5H28.5L21.2 18Z"
          fill="currentColor"
          opacity="0.82"
        />
        <circle cx="28.5" cy="18" r="2.2" fill="#FBF3DC" />
      </svg>
    </div>
  );
}
