import type { FeatureCard2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type FeatureCard2Data = {
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard2({ d, cids, styles }: { d: FeatureCard2Data; cids: string[]; styles: FeatureCard2Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("block pb-4", styles.className)}>
      <h3 data-cid={cids[1]} className="block mb-[0.4rem] text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.0625rem] font-bold leading-[1.3125rem] tracking-[0.34px]" data-component="heading">
        {d.title}
      </h3>
      <p data-cid={cids[2]} className="block text-color-001 text-[0.9375rem] leading-[1.5rem]">
        {d.description}
      </p>
    </div>
  );
}
