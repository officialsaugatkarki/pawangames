export type ListRowData = {
  text: string;
  text2: string;
  text3: string;
};
/** A list row. */
export default function ListRow({ d, cids }: { d: ListRowData; cids: string[] }) {
  return (
    <li data-cid={cids[0]} className="h-[24.5px] list-item max-lg:h-[3.0625rem]">
      {d.text}
      <strong data-cid={cids[1]} className="inline font-bold">
        {d.text2}
      </strong>
      {d.text3}
    </li>
  );
}
