export type FeatureCardData = {
  title: string;
  title2: string;
  text: string;
};
/** A feature card. */
export default function FeatureCard({ d, cids }: { d: FeatureCardData; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="border border-solid border-accent block p-5 rounded-2xl bg-surface">
      <h3 data-cid={cids[1]} className="flex mb-[0.6rem] [align-items:flow-start] gap-2 text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.0625rem] font-bold leading-[1.5rem] tracking-[0.34px]" data-component="heading">
        <span data-cid={cids[2]} className="block text-primary font-black">
          {d.title}
        </span>
        <span data-cid={cids[3]} className="block">
          {d.title2}
        </span>
      </h3>
      <div data-cid={cids[4]} className="block pl-[1.8rem] text-color-001 text-[0.9375rem] leading-[1.5rem]">
        {d.text}
      </div>
    </div>
  );
}
