import type { CSSProperties } from "react";
import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  style?: CSSProperties;
  label: string;
};
/** A content tile. */
export default function Tile({
  d,
  cids,
  styles,
  active,
  onClick,
}: {
  d: TileData;
  cids: string[];
  styles: TileStyles;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cid={cids[0]}
      className={cn(
        "border border-solid block py-1.5 px-3.5 rounded-[20px] [font-family:Arial] text-[0.8125rem] font-bold leading-[0.9375rem] cursor-pointer",
        styles.className,
        active ? "border-primary text-color-002" : "border-border text-color-036 bg-surface"
      )}
      style={active ? { backgroundImage: "linear-gradient(135deg, var(--primary), var(--clr-62))" } : undefined}
      data-component="button"
    >
      {d.label}
    </button>
  );
}
