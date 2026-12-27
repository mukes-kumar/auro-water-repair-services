export function LogoMark({inverted = false}: {inverted?: boolean}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          className={inverted ? 'fill-[#22d3ee]' : 'fill-[#082036] dark:fill-[#22d3ee]'}
        />
        {/* Clean water droplet */}
        <path
          d="M16 6.2C16 6.2 9.4 13.8 9.4 18.7C9.4 22.4 12.35 25.3 16 25.3C19.65 25.3 22.6 22.4 22.6 18.7C22.6 13.8 16 6.2 16 6.2Z"
          stroke={inverted ? '#051320' : '#22d3ee'}
          strokeWidth="1.9"
          strokeLinejoin="round"
          className={inverted ? '' : 'dark:stroke-[#051320]'}
        />
        {/* Subtle filtration wave inside droplet */}
        <path
          d="M11.7 19.3C13 18 14.5 18 16 19.3C17.5 20.6 19 20.6 20.3 19.3"
          stroke={inverted ? '#051320' : '#ffffff'}
          strokeWidth="1.65"
          strokeLinecap="round"
          className={inverted ? '' : 'dark:stroke-[#051320]'}
        />
      </svg>
      <span
        className={`font-[Manrope] text-[18px] font-extrabold tracking-[-0.03em] whitespace-nowrap ${
          inverted ? 'text-white' : 'text-[#082036] dark:text-white'
        }`}
      >
        Auro
      </span>
    </span>
  );
}
