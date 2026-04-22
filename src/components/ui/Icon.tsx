import type { SVGProps } from "react";

type IconName =
  | "home"
  | "collector"
  | "control"
  | "plan"
  | "arrow-left"
  | "arrow-right"
  | "chevron-left"
  | "chevron-right"
  | "chevron-down"
  | "search"
  | "filter"
  | "upload"
  | "camera"
  | "map-pin"
  | "compass"
  | "calendar"
  | "clock"
  | "users"
  | "team"
  | "check"
  | "x"
  | "plus"
  | "edit"
  | "trash"
  | "alert"
  | "info"
  | "activity"
  | "bar-chart"
  | "pie-chart"
  | "layers"
  | "grid"
  | "list"
  | "target"
  | "shield"
  | "building"
  | "external";

const paths: Record<IconName, React.ReactNode> = {
  home: <path d="M3 11 12 3l9 8M5 10v10h14V10" />,
  collector: (
    <>
      <path d="M4 7h3l2-2h6l2 2h3v12H4z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  control: (
    <>
      <path d="M12 2v20M6 22h12M8 18l4-12 4 12" />
    </>
  ),
  plan: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 4v5M16 4v5" />
    </>
  ),
  "arrow-left": <path d="M19 12H5m7-7-7 7 7 7" />,
  "arrow-right": <path d="M5 12h14m-7-7 7 7-7 7" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  filter: <path d="M3 5h18l-7 9v6l-4-2v-4Z" />,
  upload: <path d="M12 16V4m0 0-5 5m5-5 5 5M4 20h16" />,
  camera: (
    <>
      <path d="M4 7h3l2-2h6l2 2h3v12H4z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
      <circle cx="17" cy="8" r="2.5" />
      <path d="M22 18c0-2.5-2-4.5-4.5-4.5" />
    </>
  ),
  team: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </>
  ),
  check: <path d="m5 12 4.5 4.5L20 6" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  edit: <path d="M4 20h4l10-10-4-4L4 16v4z" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />,
  alert: (
    <>
      <path d="M12 3 2 21h20z" />
      <path d="M12 10v5M12 18v.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v.01M12 11v5" />
    </>
  ),
  activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  "bar-chart": <path d="M4 20V10m6 10V4m6 16v-8m6 8V8" />,
  "pie-chart": (
    <>
      <path d="M12 3v9h9a9 9 0 1 1-9-9z" />
      <path d="M14 3a8 8 0 0 1 7 7h-7z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5M3 18l9 5 9-5" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  shield: <path d="M12 3 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z" />,
  building: (
    <>
      <path d="M4 21V5h12v16M16 9h4v12" />
      <path d="M8 8h1M8 12h1M8 16h1M12 8h1M12 12h1M12 16h1" />
    </>
  ),
  external: <path d="M7 17 17 7M8 7h9v9" />,
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
