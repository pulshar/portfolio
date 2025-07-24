export default function Image({
  src,
  fallback,
  type = "image/webp",
  ...delegated
}) {
  return (
    <picture>
      <source srcSet={src} type={type} />
      <img loading="lazy" decoding="async" src={fallback} {...delegated} />
    </picture>
  );
}
