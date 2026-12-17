import { BREEDS } from "@/data/breeds";
import { useBreed } from "@/context/BreedContext";

type Props = {
  title: string;
  variant: "advertorial" | "sales";
  className?: string;
};

export default function BreedSelector({ title, variant, className = "" }: Props) {
  const { breed, setBreedId } = useBreed();
  const active = variant === "sales" ? "bg-caramel border-caramel text-white" : "bg-brandred border-brandred text-white";
  const hover = variant === "sales" ? "hover:border-caramel" : "hover:border-brandred";

  return (
    <div className={className}>
      <p
        className={
          variant === "sales"
            ? "mb-2 font-heading text-[15px] font-bold tracking-[0.6px] text-ink"
            : "mb-3 font-heading text-[18px] font-bold tracking-[0.3px] text-ink md:text-[20px]"
        }
      >
        {title}
      </p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={title}>
        {BREEDS.map((b) => {
          const selected = breed?.id === b.id;
          return (
            <button
              key={b.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setBreedId(selected ? null : b.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-[6px] font-body text-[13px] leading-none tracking-[0.3px] transition-colors ${
                selected ? active : `border-line bg-white text-ink ${hover}`
              }`}
            >
              <span aria-hidden="true">{b.emoji}</span>
              {b.nome}
            </button>
          );
        })}
      </div>
    </div>
  );
}
