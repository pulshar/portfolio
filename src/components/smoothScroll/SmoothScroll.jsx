import { ReactLenis } from "@studio-freight/react-lenis";

function SmoothScroll({ children }) {
  // lenis options for configuration
  const lenisOptions = {
    lerp: 0.2,
  };

  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}
export default SmoothScroll;
