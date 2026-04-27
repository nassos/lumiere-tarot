type Props = {
  size?: "sm" | "md";
  shimmer?: boolean;
};

export function CardBack({ size = "md", shimmer = false }: Props) {
  const dim =
    size === "sm" ? "h-32 w-20" : "h-44 w-28";

  return (
    <div
      className={`${dim} relative flex shrink-0 items-center justify-center rounded-lg border border-mystic-gold/50 bg-gradient-to-br from-midnight-700 via-midnight-800 to-midnight-950 shadow-inner ${shimmer ? "animate-pulse" : ""}`}
    >
      <div className="absolute inset-2 rounded-md border border-mystic-gold/20" />
      <span className="font-serif text-2xl text-mystic-gold/60">✶</span>
    </div>
  );
}
