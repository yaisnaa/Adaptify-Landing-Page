import {
  ChartLineUp,
  ChatCircleText,
  Compass,
  Plant,
  ShieldCheck,
  Sliders,
  Smiley,
  Target,
  UserFocus,
  UsersThree,
} from "@phosphor-icons/react/ssr";
import type { IconName } from "@/content/types";

/** Peta nama ikon (dipakai konten) ke ikon Phosphor. Design system: Phosphor, weight bold. */
const ICONS = {
  "user-focus": UserFocus,
  target: Target,
  "chat-insight": ChatCircleText,
  link: UsersThree,
  compass: Compass,
  sliders: Sliders,
  plant: Plant,
  smiley: Smiley,
  "chart-line-up": ChartLineUp,
  "shield-check": ShieldCheck,
}satisfies Record<IconName, unknown>;

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  const Component = ICONS[name];
  return <Component size={size} weight="bold" className={className} aria-hidden />;
}
