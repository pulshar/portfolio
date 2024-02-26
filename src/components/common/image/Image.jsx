export default function Image({
  src,
  fallback,
  type = "image/avif",
  ...delegated
}) {
  return (
    <picture>
      <source srcSet={src} type={type} />
      <img src={fallback} {...delegated} />
    </picture>
  );
}
