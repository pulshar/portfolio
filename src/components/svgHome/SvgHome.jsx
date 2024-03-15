import styles from "./styles.module.scss";
import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SvgIcon from "../../assets/svg/rounded-detail";

export default function SvgHome() {
  // anim svgCircle
  const svgSymbol = useRef(null);
  const svgWrapper = useRef(null);
  let rotation = 0;
  let direction = 1;
  let elId;

  const animate = () => {
    if (rotation > 360) {
      rotation = 0;
    } else if (rotation < -360) {
      rotation = 0;
    }

    if (svgSymbol.current) {
      gsap.set(svgSymbol.current, { rotate: rotation });
      elId = requestAnimationFrame(animate);
      rotation += 0.3 * direction;
    }
  };

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(svgWrapper.current, {
      scrollTrigger: {
        trigger: document.documentElement,
        scrub: 4,
        start: 0,
        end: window.innerHeight,
        // onUpdate: (e) => (direction = e.direction * -1),
      },
      // rotate: "360",
      rotate: "90",
    });
    requestAnimationFrame(animate);
    return () => {
      if (elId) {
        cancelAnimationFrame(elId);
      }
    };
  });

  // end anim svgCircle *******
  return (
    <div ref={svgWrapper} className={styles.svgHome}>
      <div ref={svgSymbol}>
        <SvgIcon />
      </div>
    </div>
  );
}
