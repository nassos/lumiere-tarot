type Size = "sm" | "md" | "lg" | "fill";

type Props = {
  size?: Size;
  shimmer?: boolean;
  className?: string;
};

const DIM: Record<Size, string> = {
  sm: "h-32 w-20",
  md: "h-44 w-28",
  lg: "h-56 w-36",
  fill: "h-full w-full",
};

export function CardBack({ size = "md", shimmer = false, className = "" }: Props) {
  return (
    <div
      className={`${DIM[size]} relative shrink-0 overflow-hidden rounded-xl border-2 border-lumiere-purple-300 bg-lumiere-purple-700 shadow-card-lg ${shimmer ? "animate-pulse" : ""} ${className}`}
      style={{
        backgroundImage: "url(/cards/back.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-hidden
    />
  );
}
