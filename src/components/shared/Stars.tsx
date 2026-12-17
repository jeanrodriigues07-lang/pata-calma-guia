type Props = { color?: string; size?: number; className?: string };

export default function Stars({ color = "#dca963", size = 14, className = "" }: Props) {
  return (
    <span className={`inline-flex gap-[2px] ${className}`} aria-label="5 de 5 estrelas" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 2.5l2.94 6.06 6.56.9-4.78 4.6 1.17 6.53L12 17.4l-5.89 3.19 1.17-6.53-4.78-4.6 6.56-.9L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}
