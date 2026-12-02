interface BrandMarkProps {
  className?: string;
  decorative?: boolean;
}

export function BrandMark({ className = 'w-10 h-10', decorative = true }: BrandMarkProps) {
  return (
    <img
      src="/assets/aistudio/mflogo_1f157d7e.png"
      alt={decorative ? '' : 'Magic Fix Beauty Salon logo'}
      aria-hidden={decorative ? true : undefined}
      className={`${className} object-contain rounded-full bg-white/95 drop-shadow-[0_2px_8px_rgba(201,152,58,0.4)]`}
    />
  );
}
