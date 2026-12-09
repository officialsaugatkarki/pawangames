import type { TileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TileData = {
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
        "border border-solid flex py-[0.45rem] px-[0.85rem] rounded-[10px] items-center gap-[0.4rem] [font-family:Arial] text-[0.8125rem] font-bold leading-[0.9375rem] text-center cursor-pointer transition",
        styles.className,
        active ? "border-primary text-primary bg-color-014" : "border-clr-8 text-muted-foreground hover:text-color-004"
      )}
      data-component="button"
    >
      <i data-cid={cids[1]} className={cn("block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.8125rem] before:text-[0.8125rem] before:font-black before:leading-[0.8125rem] before:text-center", styles.className2)} />
      {d.label}
    </button>
  );
}
