import styles from "./styles.module.scss";
import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { svgIcon } from "../../assets/images/rounded-detail";

export default function SvgHome() {
  // anim svgCircle
  const svgSymbol = useRef(null);
  const svgWrapper = useRef(null);
  let rotation = 0;
  let direction = 1;

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const intervalAnimate = setInterval(() => {
      if (rotation > 360) {
        rotation = 0;
      } else if (rotation < -360) {
        rotation = 0;
      }

      gsap.set(svgSymbol.current, { rotate: rotation });
      rotation += 0.1 * direction;
    });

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

    return () => {
      clearInterval(intervalAnimate);
    };
  });

  // end anim svgCircle *******
  return (
    <div ref={svgWrapper} className={styles.svgHome}>
      <div ref={svgSymbol}>{svgIcon}</div>
    </div>
  );
}
