import type { Tile5Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Tile5Data = {
  label2: string;
  label?: string;
};
/** A content tile. */
export default function Tile5({
  d,
  cids,
  styles,
  active,
  onClick,
}: {
  d: Tile5Data;
  cids: string[];
  styles: Tile5Styles;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      data-cid={cids[0]}
      onClick={onClick}
      className={cn(
        "flex py-[0.15rem] px-[0.1rem] rounded-lg flex-col items-center flex-1 gap-[0.15rem] [font-family:Arial] text-[0.625rem] font-bold leading-[0.6875rem] text-center cursor-pointer max-lg:h-[2.1875rem] max-lg:min-w-0",
        styles.className,
        active && "text-primary [text-shadow:var(--clr-59)_0px_0px_10px]"
      )}
      type="button"
      title={d.label}
    >
      <i data-cid={cids[1]} className={cn("block min-w-0 [font-family:'Font_Awesome_6_Free'] text-[1.0625rem] font-black leading-[1.0625rem] before:text-[1.0625rem] before:font-black before:leading-[1.0625rem] before:text-center", styles.className2)} />
      <span data-cid={cids[2]} className="block min-w-0 max-w-full overflow-hidden whitespace-nowrap text-nowrap">
        {d.label2}
      </span>
    </button>
  );
}
