export interface NavLink {
  href: string;
  label: string;
}

/** Primary navigation, shared by header and mobile overlay. */
export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/for-users", label: "For Users" },
  { href: "/for-care-teams", label: "For Care Teams" },
  { href: "/for-organizations", label: "For Organizations" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/privacy-trust", label: "Privacy & Trust" },
  { href: "/devices", label: "Devices" },
];

export const REQUEST_DEMO_HREF = "/request-demo";
