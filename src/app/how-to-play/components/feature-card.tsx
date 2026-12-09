export type FeatureCardData = {
  text: string;
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard({ d, cids }: { d: FeatureCardData; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="border border-solid border-border block p-[1.2rem] rounded-[14px] bg-surface">
      <span data-cid={cids[1]} className="h-7 inline-flex mb-2 rounded-[50%] justify-center items-center text-color-002 font-black bg-primary" data-component="badge">
        {d.text}
      </span>
      <h3 data-cid={cids[2]} className="block mb-[0.4rem] text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.0625rem] font-bold leading-[1.3125rem] tracking-[0.34px]" data-component="heading">
        {d.title}
      </h3>
      <p data-cid={cids[3]} className="block text-color-003 text-sm leading-[1.25rem]">
        {d.description}
      </p>
    </div>
  );
}
