type Props = { items: string[]; className?: string; speed?: string };

export default function Ticker({ items, className = "", speed = "40s" }: Props) {
  const seq = Array.from({ length: 4 }).flatMap(() => items);
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {seq.map((t, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-[30px] md:px-[64px]">{t}</span>
          <span>-</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden py-[11px] font-body text-[15px] font-bold tracking-[0.6px] md:py-[13px] md:text-[17.5px] ${className}`}>
      <div className="flex w-max animate-ticker" style={{ animationDuration: speed }}>
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
