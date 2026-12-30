const paths = {
  play: "M7 4 20 12 7 20Z",
  arrow: "M5 19 19 5M6 5h13v13",
  down: "M12 3v18m-7-7 7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  close: "M5 5l14 14M19 5 5 19",
  menu: "M3 7h18M3 17h18",
  moon: "M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5.6 5.2 5.6 14.8 0 20-5.6-5.2-5.6-14.8 0-20Z",
  pin: "M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  box: "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  copy: "M9 9h12v12H9zM15 5V3H3v12h2",
  check: "m4 12 5 5L20 6",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  code: "M7 7l-5 5 5 5m10-10 5 5-5 5M14 3l-4 18",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      className={name === "arrow" ? "diagonal" : undefined}>
      <path d={paths[name]} />
    </svg>
  );
}

export function Monogram() {
  return (
    <svg aria-hidden viewBox="0 0 68 36" width="62" height="34" fill="currentColor">
      <path d="M7 3h23l-1.6 6.7h-15l-1.2 5h13.5L24.2 21H10.7l-1.2 5.3h15.2L23 33H0zM34 3h8l-2.7 11.6h10L52 3h8l-7 30h-8l2.7-11.7h-10L35 33h-8z"/>
      <circle cx="62.6" cy="29" r="4.3" fill="var(--red)" />
    </svg>
  );
}
