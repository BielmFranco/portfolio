export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5 font-mono">
      {items.map((item) => (
        <li key={item} className="border border-line bg-accent-soft px-2 py-0.5 text-xs text-accent">
          {item}
        </li>
      ))}
    </ul>
  );
}
