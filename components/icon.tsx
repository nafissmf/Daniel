import type { LucideIcon, LucideProps } from "lucide-react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Handshake,
  Landmark,
  Megaphone,
  Menu,
  Mic,
  Microscope,
  Moon,
  Rocket,
  Sailboat,
  Scale,
  ScanEye,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Target,
  Trees,
  Waves,
  X,
} from "lucide-react";

const ICONS = {
  "arrow-right": ArrowRight,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "clipboard-check": ClipboardCheck,
  compass: Compass,
  "file-text": FileText,
  "graduation-cap": GraduationCap,
  handshake: Handshake,
  landmark: Landmark,
  megaphone: Megaphone,
  menu: Menu,
  mic: Mic,
  microscope: Microscope,
  moon: Moon,
  rocket: Rocket,
  sailboat: Sailboat,
  scale: Scale,
  "scan-eye": ScanEye,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  sprout: Sprout,
  sun: Sun,
  target: Target,
  trees: Trees,
  waves: Waves,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS | "instagram";

type IconProps = Omit<LucideProps, "name"> & {
  name: IconName;
  size?: number;
  strokeWidth?: number;
};

/**
 * Renders a crisp vector icon matching Feather/Lucide stroke geometry.
 */
export function Icon({
  name,
  size = 20,
  strokeWidth = 1.8,
  className,
  ...props
}: IconProps) {
  if (name === "instagram") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable={false}
        className={className}
        {...props}
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  const Component = ICONS[name];

  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden={true}
      focusable={false}
      className={className}
      {...props}
    />
  );
}
