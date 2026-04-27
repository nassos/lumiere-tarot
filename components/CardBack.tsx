type Props = {
  size?: "sm" | "md";
  shimmer?: boolean;
};

export function CardBack({ size = "md", shimmer = false }: Props) {
  const dim = size === "sm" ? "h-32 w-20" : "h-44 w-28";

  return (
    <div
      className={`${dim} relative flex shrink-0 items-center justify-center rounded-lg border border-lumiere-purple-300/50 bg-gradient-to-br from-lumiere-lavender-100 via-white to-lumiere-pink-100 shadow-card ${shimmer ? "animate-pulse" : ""}`}
    >
      <div className="absolute inset-2 rounded-md border border-lumiere-purple-300/30" />
      <span className="font-serif text-2xl text-lumiere-gold">✦</span>
    </div>
  );
}
