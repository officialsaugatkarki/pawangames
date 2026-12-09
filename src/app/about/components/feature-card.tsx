import type { FeatureCardStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type FeatureCardData = {
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard({ d, cids, styles }: { d: FeatureCardData; cids: string[]; styles: FeatureCardStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid block p-6 rounded-[18px] bg-surface", styles.className)}>
      <i data-cid={cids[1]} className={cn("inline-block mb-4 [font-family:'Font_Awesome_6_Free'] text-[2rem] font-black leading-8 before:text-[2rem] before:font-black before:leading-8", styles.className2)} />
      <h3 data-cid={cids[2]} className="block mb-2 text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-lg font-extrabold leading-[1.4375rem] tracking-[0.37px]" data-component="heading">
        {d.title}
      </h3>
      <p data-cid={cids[3]} className="block text-color-003 text-sm leading-[1.4375rem]">
        {d.description}
      </p>
    </div>
  );
}
