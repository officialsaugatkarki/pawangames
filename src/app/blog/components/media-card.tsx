import type { MediaCardStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaCardData = {
  alt: string;
  imgSrc: string;
  text: string;
  text2: string;
  title: string;
  description: string;
};
/** A card with media + heading. */
export default function MediaCard({ d, cids, styles }: { d: MediaCardData; cids: string[]; styles: MediaCardStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid border-accent flex rounded-[20px] flex-col overflow-hidden bg-color-009", styles.className)}>
      <div data-cid={cids[1]} className="h-42.5 block relative overflow-hidden">
        <img data-cid={cids[2]} className="w-full h-42.5 inline overflow-clip object-cover" data-component="image" alt={d.alt} src={d.imgSrc} />
        <span data-cid={cids[3]} className={cn("h-5.5 border border-solid border-primary block absolute bottom-3 left-3 py-[0.1875rem] px-2 rounded-[10px] text-primary text-xs font-bold leading-3.5 bg-color-034", styles.className2)}>
          {d.text}
        </span>
      </div>
      <div data-cid={cids[4]} className={cn("flex p-5 flex-col flex-1", styles.className3)}>
        <span data-cid={cids[5]} className="block mb-[0.4rem] text-muted-foreground text-xs leading-[0.9375rem]">
          {d.text2}
        </span>
        <h3 data-cid={cids[6]} className="block mb-[0.6rem] text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-lg font-extrabold leading-[1.5625rem] tracking-[0.35px]" data-component="heading">
          {d.title}
        </h3>
        <p data-cid={cids[7]} className="block mb-4 flex-1 text-color-003 text-sm leading-[1.25rem]">
          {d.description}
        </p>
        <a data-cid={cids[8]} className="flex items-center gap-1.5 text-primary text-sm font-bold leading-4 cursor-pointer" data-component="link" href="/blog/best-sweepstakes-casinos-fast-cash-app-zelle-cashouts">
          {"Read Article "}
          <i data-cid={cids[9]} className="block [font-family:'Font_Awesome_6_Free'] text-xs font-black leading-3 before:content-[''] before:text-primary before:text-xs before:font-black before:leading-3" />
        </a>
      </div>
    </div>
  );
}
