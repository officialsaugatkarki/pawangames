export type Tile3Data = {
  imgSrc: string;
};
/** A content tile. */
export default function Tile3({ d, cids }: { d: Tile3Data; cids: string[] }) {
  return (
    <img data-cid={cids[0]} className="w-11 h-11 border border-solid border-color-022 block rounded-[10px] overflow-clip object-cover shadow-[var(--clr-42)_0px_4px_12px_0px] max-lg:w-10 max-lg:h-10" data-component="image" alt="" src={d.imgSrc} />
  );
}
