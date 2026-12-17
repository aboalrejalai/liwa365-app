import {
  Camera,
  Compass,
  Feather,
  Gift,
  Leaf,
  Moon,
  Palette,
  Sparkles,
  Sprout,
  Store,
  TreePalm,
  Waves,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  stars: Sparkles,
  palm: TreePalm,
  moon: Moon,
  gift: Gift,
  sprout: Sprout,
  compass: Compass,
  palette: Palette,
  store: Store,
  waves: Waves,
  camera: Camera,
  feather: Feather,
  leaf: Leaf,
};

export function OppIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
