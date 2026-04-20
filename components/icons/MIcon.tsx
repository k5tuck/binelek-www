import { ICONS } from "./icons";

type Props = {
  name: keyof typeof ICONS | string;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export function MIcon({
  name,
  size = 20,
  strokeWidth = 1.75,
  className,
}: Props) {
  const node = ICONS[name];
  if (!node) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {node}
    </svg>
  );
}
