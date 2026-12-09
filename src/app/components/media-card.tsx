import type { MediaCardStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCardData = {
  alt: string;
  imgSrc: string;
  text: string;
  title: string;
};
/** A card with media + heading. */
export default function MediaCard({
  d,
  cids,
  styles,
  isFavorite,
  onToggleFavorite,
  onPlay,
}: {
  d: MediaCardData;
  cids: string[];
  styles: MediaCardStyles;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPlay?: () => void;
}) {
  return (
    <div
      data-cid={cids[0]}
      onClick={onPlay}
      className={cn("border border-solid border-border flex relative rounded-[18px] flex-col overflow-hidden bg-color-019 shadow-[var(--clr-54)_0px_10px_30px_0px] [backdrop-filter:blur(16px)] cursor-pointer hover:border-primary/60 transition", styles.className)}
    >
      <div data-cid={cids[1]} className="block relative pt-[9.475rem] overflow-hidden bg-color-005 max-md:pt-[115.5px] md:max-lg:pt-[159.3px]">
        <img data-cid={cids[2]} className="w-full h-full block absolute top-0 left-0 overflow-clip object-cover" data-component="image" alt={d.alt} src={d.imgSrc} />
        <div data-cid={cids[3]} className="h-full block absolute top-0 inset-x-0" style={{ backgroundImage: "linear-gradient(to top, var(--clr-55) 0%, var(--clr-8) 60%)" }} />
        <div data-cid={cids[4]} className="h-7 flex absolute top-2 inset-x-2 z-2 justify-between items-center gap-[0.3rem]">
          <div data-cid={cids[5]} className="block">
            <span data-cid={cids[6]} className="border border-solid border-primary inline py-1 px-[0.65rem] rounded-lg text-primary text-xs font-extrabold leading-3.5 tracking-[0.58px] uppercase bg-color-014 shadow-[var(--color-025)_0px_0px_15px_0px]">
              {d.text}
            </span>
          </div>
          <button
            data-cid={cids[7]}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite?.();
            }}
            aria-label={isFavorite ? `Remove ${d.title} from favorites` : `Add ${d.title} to favorites`}
            className={cn(
              "w-7 h-7 border flex rounded-[50%] justify-center items-center shrink-0 [font-family:Arial] text-[0.8125rem] leading-3.5 text-center [backdrop-filter:blur(8px)] cursor-pointer transition",
              isFavorite
                ? "border-primary text-primary bg-color-014"
                : "border-surface-3 text-color-011 bg-color-017"
            )}
            data-component="button"
            type="button"
          >
            <i
              data-cid={cids[8]}
              className={cn(
                "block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.8125rem] before:content-[''] before:text-[0.8125rem] before:leading-[0.8125rem] before:text-center",
                isFavorite ? "before:text-primary" : "before:text-color-011"
              )}
            />
          </button>
        </div>
      </div>
      <div data-cid={cids[9]} className={cn("flex p-[0.85rem] flex-col justify-between flex-1 gap-[0.65rem] max-md:py-[0.7rem] max-md:px-[0.6rem]", styles.className2)}>
        <div data-cid={cids[10]} className={cn("block", styles.className3)}>
          <h3 data-cid={cids[11]} className={cn("block mb-[0.2rem] overflow-hidden text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.0625rem] font-extrabold leading-[1.25rem] tracking-[0.34px] whitespace-nowrap text-nowrap max-md:text-sm max-md:leading-[1.0625rem] max-md:tracking-[0.29px]", styles.className4)} data-component="heading">
            {d.title}
          </h3>
          <div data-cid={cids[12]} className="flex items-center gap-[0.35rem] text-muted-foreground text-xs leading-3.5">
            <i data-cid={cids[13]} className="block text-primary [font-family:'Font_Awesome_6_Free'] text-[0.625rem] font-black leading-[0.625rem] before:content-[''] before:text-primary before:text-[0.625rem] before:font-black before:leading-[0.625rem]" />
            <span data-cid={cids[14]} className="block">
              {"Slots & Fish"}
            </span>
          </div>
        </div>
        <div data-cid={cids[15]} className="flex flex-col gap-[0.4rem]">
          <button
            data-cid={cids[16]}
            onClick={(e) => {
              e.stopPropagation();
              onPlay?.();
            }}
            className="h-[33.5px] flex py-[9.3px] px-[0.45rem] rounded-[10px] justify-center items-center gap-[0.6rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] text-xs font-extrabold leading-[0.9375rem] tracking-[0.49px] text-center uppercase whitespace-nowrap text-nowrap shadow-[var(--color-007)_0px_0px_20px_0px] cursor-pointer"
            style={{ backgroundImage: "linear-gradient(135deg, var(--color-020) 0%, var(--clr-56) 100%)" }}
            data-component="button"
            type="button"
          >
            <i data-cid={cids[17]} className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.75rem] before:content-[''] before:text-color-002 before:text-xs before:font-black before:leading-[0.75rem] before:tracking-[0.49px] before:text-center" />
            <span data-cid={cids[18]} className="block">
              PLAY
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
