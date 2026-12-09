import type { MediaCardStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaCardData = {
  alt: string;
  imgSrc: string;
  text: string;
  title: string;
  description: string;
  description2: string;
  text2: string;
  text3: string;
  text4: string;
  label: string;
};
/** A card with media + heading. */
export default function MediaCard({ d, cids, styles }: { d: MediaCardData; cids: string[]; styles: MediaCardStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid border-accent flex rounded-[20px] flex-col overflow-hidden bg-color-009 shadow-[var(--clr-72)_0px_8px_32px_0px] [backdrop-filter:blur(12px)]", styles.className)}>
      <div data-cid={cids[1]} className="h-47.5 block relative overflow-hidden bg-color-016">
        <img data-cid={cids[2]} className="w-full h-47.5 inline overflow-clip object-cover" data-component="image" alt={d.alt} src={d.imgSrc} />
        <span data-cid={cids[3]} className={cn("h-[1.5625rem] border border-solid border-primary block absolute top-3 right-3 py-1 px-2.5 rounded-xl text-primary text-xs font-bold leading-[0.9375rem] bg-color-018 [backdrop-filter:blur(6px)]", styles.className2)}>
          {d.text}
        </span>
      </div>
      <div data-cid={cids[4]} className={cn("flex p-6 flex-col flex-1", styles.className3)}>
        <h2 data-cid={cids[5]} className="block mb-1 text-primary [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.3125rem] font-extrabold leading-6.5 tracking-[0.42px]" data-component="heading">
          {d.title}
        </h2>
        <p data-cid={cids[6]} className="block mb-3 text-color-015 text-sm font-bold leading-4">
          {d.description}
        </p>
        <p data-cid={cids[7]} className="block mb-4 flex-1 text-color-001 text-sm leading-[1.4375rem]">
          {d.description2}
        </p>
        <div data-cid={cids[8]} className="h-[3.275rem] flex mb-5 flex-wrap gap-[0.4rem]">
          <span data-cid={cids[9]} className="border border-solid border-border block py-[0.1875rem] px-2 rounded-md text-color-008 text-xs leading-[0.9375rem] bg-surface">
            {d.text2}
          </span>
          <span data-cid={cids[10]} className="border border-solid border-border block py-[0.1875rem] px-2 rounded-md text-color-008 text-xs leading-[0.9375rem] bg-surface">
            {d.text3}
          </span>
          <span data-cid={cids[11]} className="border border-solid border-border block py-[0.1875rem] px-2 rounded-md text-color-008 text-xs leading-[0.9375rem] bg-surface">
            {d.text4}
          </span>
        </div>
        <a data-cid={cids[12]} className="h-11 flex p-3 rounded-xl justify-center items-center gap-[0.6rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] font-extrabold tracking-[0.64px] text-center uppercase shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-component="link" href="/?action=login">
          {d.label}
        </a>
      </div>
    </div>
  );
}
