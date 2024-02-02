// import { useRef, useState } from "react";

// import { motion } from "framer-motion";
// import useDetectDevice from "../../../hooks/useDetectDevice";

// export default function MagneticItem({ children }) {
//   const ref = useRef(null);

//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const device = useDetectDevice();

//   const handleMouse = (e) => {
//     const { clientX, clientY } = e;
//     const { height, width, left, top } = ref.current.getBoundingClientRect();
//     const middleX = clientX - (left + width / 2);
//     const middleY = clientY - (top + height / 2);

//     setPosition({ x: middleX, y: middleY });
//   };

//   const reset = () => {
//     setPosition({ x: 0, y: 0 });
//   };

//   const { x, y } = position;

//   return (
//     <motion.div
//       style={{ position: "relative" }}
//       ref={ref}
//       onMouseMove={device === "desktop" ? handleMouse : () => null}
//       onMouseLeave={device === "desktop" ? reset : () => null}
//       // animate={{ x, y }}
//       animate={{ x: x * 0.35, y: y * 0.35 }}
//       transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
//     >
//       {children}
//     </motion.div>
//   );
// }

import { useEffect, useRef } from "react";
import gsap from "gsap";

import useDetectDevice from "../../../hooks/useDetectDevice";

export default function MagneticItem({ children }) {
  const magnetic = useRef(null);

  const device = useDetectDevice();

  useEffect(() => {
    const el = magnetic.current;
    const xTo = gsap.quickTo(el, "x", {
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });

    const mouseMoving = (e) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = el.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.35);
      yTo(y * 0.35);
    };

    const mouseLeaving = () => {
      xTo(0);
      yTo(0);
    };
    if (device === "desktop") {
      console.log("attach");
      el.addEventListener("mousemove", mouseMoving);
      el.addEventListener("mouseleave", mouseLeaving);
    }
    return () => {
      el.removeEventListener("mousemove", mouseMoving);
      el.removeEventListener("mouseleave", mouseLeaving);
    };
  }, [device]);

  // return React.cloneElement(children, { ref: magnetic });
  return <div ref={magnetic}>{children}</div>;
}
