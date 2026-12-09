import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  text: string;
  description: string;
};
/** A content tile. */
export default function Tile({ d, cids, styles }: { d: TileData; cids: string[]; styles: TileStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid block p-5 rounded-2xl bg-surface", styles.className)}>
      <div data-cid={cids[1]} className={cn("block mb-[0.4rem] text-[1.1875rem] font-black leading-6", styles.className2)}>
        {d.text}
      </div>
      <p data-cid={cids[2]} className="block text-color-003 text-sm leading-[1.3125rem]">
        {d.description}
      </p>
    </div>
  );
}
