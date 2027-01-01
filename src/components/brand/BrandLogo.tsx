type BrandLogoProps = {
  className?: string;
  label?: string;
};

export default function BrandLogo({
  className = "",
  label = "Techlyser Web Solutions",
}: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`site-brand-logo ${className}`.trim()}
    />
  );
}
