import type { BrandColor } from "@/lib/theme";
import { badgeClass, dotClass } from "@/lib/theme";

export function Badge({
  children,
  color = "navy",
  dot = false,
}: {
  children: React.ReactNode;
  color?: BrandColor;
  dot?: boolean;
}) {
  return (
    <span className={badgeClass(color)}>
      {dot && <span className={dotClass(color)} />}
      {children}
    </span>
  );
}
