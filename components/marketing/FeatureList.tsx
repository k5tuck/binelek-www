import { DiamondBullet } from "./DiamondBullet";

type Props = {
  items: string[];
};

export function FeatureList({ items }: Props) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-[14px] text-subtle leading-[1.6]">
          <DiamondBullet />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
