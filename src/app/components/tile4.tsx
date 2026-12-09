import type { Tile4Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Tile4Data = {
  label: string;
  label2: string;
  details?: string;
};
/** A content tile. */
export default function Tile4({
  d,
  cids,
  styles,
  expanded,
  onToggle,
}: {
  d: Tile4Data;
  cids: string[];
  styles: Tile4Styles;
  expanded?: boolean;
  onToggle?: () => void;
}) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid border-border block rounded-2xl overflow-hidden bg-color-037", expanded ? "h-auto" : "h-18", !expanded && styles.className)}>
      <button
        data-cid={cids[1]}
        onClick={onToggle}
        aria-expanded={Boolean(expanded)}
        className="w-full min-h-18 flex py-4 px-5 justify-between items-center gap-4 text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-left cursor-pointer"
        data-component="button"
        type="button"
      >
        <div data-cid={cids[2]} className="h-full flex items-center gap-[0.85rem]">
          <div data-cid={cids[3]} className={cn("w-9.5 h-9.5 border border-solid flex rounded-[10px] justify-center items-center shrink-0 text-base leading-4.5", styles.className2)}>
            <i data-cid={cids[4]} className={cn("block [font-family:'Font_Awesome_6_Free'] font-black leading-4 before:text-base before:font-black before:leading-4 before:text-left", styles.className3)} />
          </div>
          <div data-cid={cids[5]} className="block">
            <div data-cid={cids[6]} className="block text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[0.9375rem] font-black leading-[1.1875rem] tracking-[0.29px]">
              {d.label}
            </div>
            <div data-cid={cids[7]} className="block mt-[0.15rem] text-muted-foreground text-xs leading-3.5">
              {d.label2}
            </div>
          </div>
        </div>
        <div data-cid={cids[8]} className={cn("w-7 h-7 flex rounded-[50%] justify-center items-center shrink-0 text-muted-foreground text-xs leading-3.5 bg-surface transition-transform", expanded && "rotate-180")}>
          <i data-cid={cids[9]} className="block [font-family:'Font_Awesome_6_Free'] font-black leading-3 before:content-[''] before:text-muted-foreground before:text-xs before:font-black before:leading-3 before:text-left" />
        </div>
      </button>
      {expanded && d.details && (
        <div className="px-5 pb-4 pt-1 border-t border-border/60 text-xs text-color-001 leading-relaxed">
          {d.details}
        </div>
      )}
    </div>
  );
}
