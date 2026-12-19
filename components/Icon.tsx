const shapes = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  diagonal: "M5.5 18.5 18 6M6 6h12v12",
  down: "M12 4v16m-6-6 6 6 6-6",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M3 8h18M3 16h18",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  copy: "M8 8h12v13H8zM4 16H3V3h12v1",
  check: "m4 12 5 5L20 6",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  up: "M12 20V4m-6 6 6-6 6 6",
  github:
    "M9 22v-3.6c-3.5 1-4.5-1-5-2.4m11 6v-4a3 3 0 0 0-.9-2.2c3.1-.4 6.4-1.5 6.4-6.7 0-1.4-.5-2.7-1.6-3.6a5 5 0 0 0-.1-3.6c-1.5-.2-3.5 1-4.1 1.5a12 12 0 0 0-5.4 0C8.6 3 6.6 1.7 5.2 2a5 5 0 0 0-.1 3.6A5 5 0 0 0 3.5 9c0 5.2 3.3 6.3 6.4 6.7A3.3 3.3 0 0 0 9 18.4",
  linkedin: "M5 9v11M5 5v.1M10 20V9m0 5c0-6 9-7 9-1v7",
};
export function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof shapes;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "linkedin" ? 3.2 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={shapes[name]} />
    </svg>
  );
}
export function Monogram() {
  return (
    <svg
      className="monogram"
      viewBox="0 0 58 36"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 3h7l-2 12h10l2-12h7l-5 30h-7l2-12H9L7 33H0zm25 0h7l-2 12h10l2-12h7l-5 30h-7l2-12H34l-2 12h-7z" />
      <circle cx="54" cy="30" r="3.5" fill="var(--accent)" />
    </svg>
  );
}
