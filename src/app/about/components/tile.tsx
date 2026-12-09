import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile({ d, cids, styles }: { d: TileData; cids: string[]; styles: TileStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid border-border block p-[1.2rem] rounded-[14px] text-center bg-surface", styles.className)}>
      <div data-cid={cids[1]} className="block mb-[0.2rem] text-color-021 text-[1.0625rem] font-extrabold">
        {d.text}
      </div>
      <div data-cid={cids[2]} className="block text-color-032 text-[0.8125rem] leading-[0.9375rem]">
        {d.text2}
      </div>
    </div>
  );
}
