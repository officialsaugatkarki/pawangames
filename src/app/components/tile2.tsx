import type { Tile2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Tile2Data = {
  text: string;
  text2: string;
  text3: string;
  text4: string;
};
/** A content tile. */
export default function Tile2({ d, cids, styles }: { d: Tile2Data; cids: string[]; styles: Tile2Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("w-52.5 border border-solid border-color-012 flex min-w-52.5 py-[0.55rem] px-[0.9rem] rounded-[14px] items-center shrink-0 gap-[0.65rem] shadow-[var(--clr-27)_0px_4px_15px_0px]", styles.className)} style={{ backgroundImage: "linear-gradient(135deg, var(--clr-28) 0%, var(--clr-29) 100%)" }}>
      <div data-cid={cids[1]} className="w-8 h-8 border border-solid border-color-006 flex rounded-[50%] justify-center items-center shrink-0 text-color-006 text-sm leading-4 bg-color-026">
        <i data-cid={cids[2]} className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.875rem] before:content-[''] before:text-color-006 before:text-sm before:font-black before:leading-[0.875rem]" />
      </div>
      <div data-cid={cids[3]} className={cn("block min-w-0 flex-1", styles.className2)}>
        <div data-cid={cids[4]} className="flex justify-between items-center gap-[0.4rem]">
          <span data-cid={cids[5]} className="block text-color-004 text-xs font-extrabold leading-[0.9375rem] whitespace-nowrap text-nowrap">
            {d.text}
          </span>
          <span data-cid={cids[6]} className="block text-color-006 [font-family:Outfit,_'Russo_One',_sans-serif] text-sm font-black leading-4.5">
            {d.text2}
          </span>
        </div>
        <div data-cid={cids[7]} className={cn("flex mt-[0.15rem] justify-between items-center gap-[0.4rem]", styles.className3)}>
          <span data-cid={cids[8]} className={cn("block overflow-hidden text-primary text-[0.6875rem] leading-3.5 whitespace-nowrap text-nowrap", styles.className4)}>
            {d.text3}
          </span>
          <span data-cid={cids[9]} className="block text-muted-foreground text-[0.625rem] leading-[0.8125rem]">
            {d.text4}
          </span>
        </div>
      </div>
    </div>
  );
}
