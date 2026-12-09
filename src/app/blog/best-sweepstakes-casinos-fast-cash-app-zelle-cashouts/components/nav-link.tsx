import type { NavLinkStyles } from "../_styles";
import { cn } from "../../../../lib/utils";
export type NavLinkData = {
  href: string;
  label: string;
};
/** A navigation link. */
export default function NavLink({ d, cids, styles }: { d: NavLinkData; cids: string[]; styles: NavLinkStyles }) {
  return (
    <a data-cid={cids[0]} className={cn("h-[2.025rem] border border-solid flex py-[0.45rem] px-3 rounded-[10px] items-center gap-[0.35rem] text-[0.8125rem] font-bold leading-4 cursor-pointer", styles.className)} data-component="link" href={d.href}>
      <i data-cid={cids[1]} className={cn("block [font-family:'Font_Awesome_6_Free'] text-[0.8125rem] font-black leading-[0.8125rem] before:text-[0.8125rem] before:font-black before:leading-[0.8125rem]", styles.className2)} />
      <span data-cid={cids[2]} className="block">
        {d.label}
      </span>
    </a>
  );
}
