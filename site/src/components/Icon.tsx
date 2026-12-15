// Hand-drawn line icons, one stroke weight, navy by default (playbook Ch. 6.6).

const paths: Record<string, string[]> = {
  tag: ["M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z", "M8 8.01V8"],
  shield: ["M12 3l7 2.8v5.4c0 4.3-2.9 8-7 9.8-4.1-1.8-7-5.5-7-9.8V5.8z", "M9 12l2.2 2.2L15.5 10"],
  redo: ["M19.5 12a7.5 7.5 0 1 1-2.2-5.3", "M19.5 4.5v4h-4"],
  phone: ["M5.2 3.8h3.1l1.9 4.7-2.3 1.5a11.5 11.5 0 0 0 6.1 6.1l1.5-2.3 4.7 1.9v3.1a1.8 1.8 0 0 1-1.9 1.8A16.4 16.4 0 0 1 3.4 5.7a1.8 1.8 0 0 1 1.8-1.9z"],
  message: ["M4 5.5h16v10.5H10l-5 4v-4H4z"],
  mail: ["M3.5 6h17v12h-17z", "M3.5 7l8.5 6 8.5-6"],
  arrow: ["M4.5 12h15", "M13.5 6l6 6-6 6"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  x: ["M6.5 6.5l11 11", "M17.5 6.5l-11 11"],
  chevron: ["M6 9.5l6 6 6-6"],
  menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
  camera: ["M4 8h3.2l1.8-2.8h6l1.8 2.8H20v11H4z", "M12 16.6a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z"],
  pin: ["M12 21s-6.8-6-6.8-11.2a6.8 6.8 0 0 1 13.6 0C18.8 15 12 21 12 21z", "M12 12.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z"],
  clock: ["M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17z", "M12 7.5V12l3 2"],
  search: ["M10.8 17.6a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6z", "M15.8 15.8L20 20"],
  copy: ["M9 9h10.5v10.5H9z", "M5.5 15H4.5V4.5H15v1"],
  calendar: ["M4 6h16v14H4z", "M4 10h16", "M8.5 3.5v4", "M15.5 3.5v4"],
  upload: ["M12 15.5V4.5", "M7.5 9L12 4.5 16.5 9", "M4.5 19.5h15"],
  building: ["M4.5 20.5V4.5h9v16", "M13.5 9.5h6v11", "M7.5 8h3", "M7.5 12h3", "M7.5 16h3", "M16 13h1.5", "M16 16.5h1.5", "M3 20.5h18"],
  drop: ["M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0c0-4.2 6-10.6 6-10.6z"],
  home: ["M4 11l8-6.5 8 6.5", "M6 9.5v10h12v-10", "M10 19.5v-5h4v5"],
  ruler: ["M3.5 16.5l13-13 4 4-13 13z", "M7.5 12.5l2 2", "M10.5 9.5l2 2", "M13.5 6.5l2 2"],
};

export type IconName = keyof typeof paths;

export default function Icon({
  name,
  className = "size-6",
  strokeWidth = 1.75,
  title,
}: {
  name: IconName | string;
  className?: string;
  strokeWidth?: number;
  title?: string;
}) {
  const d = paths[name] ?? [];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      {d.map((p, i) => (
        <path key={i} d={p} />
      ))}
    </svg>
  );
}
