import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  icon: ReactNode;
  title: ReactNode;
  children: ReactNode;
  titleClassName?: string;
  defaultOpen?: boolean;
};

export default function Accordion({ icon, title, children, titleClassName = "", defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-[#e6e6e6]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-[10px] py-[13px] text-left"
      >
        <span className="flex shrink-0 items-center text-ink">{icon}</span>
        <span className={`flex-1 ${titleClassName}`}>{title}</span>
        <ChevronDown size={18} strokeWidth={1.5} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} hidden={!open} className="pb-[16px]">
        {children}
      </div>
    </div>
  );
}
