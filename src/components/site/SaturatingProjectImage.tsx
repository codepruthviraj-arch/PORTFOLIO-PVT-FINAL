type SaturatingProjectImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export function SaturatingProjectImage({ src, alt, className = "" }: SaturatingProjectImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`project-image h-full w-full object-cover ${className}`}
    />
  );
}
