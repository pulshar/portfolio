import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useDetectDevice from "../../../hooks/useDetectDevice";

import { motion, useMotionValue, useTransform } from "framer-motion";
import styles from "./styles.module.scss";

export default function MagneticRounded({ children, bgColor, ...attributes }) {
  const mapRange = (inputLower, inputUpper, outputLower, outputUpper) => {
    const INPUT_RANGE = inputUpper - inputLower;
    const OUTPUT_RANGE = outputUpper - outputLower;

    return (value) =>
      outputLower + (((value - inputLower) / INPUT_RANGE) * OUTPUT_RANGE || 0);
  };

  const setTransform = (item, event, x, y) => {
    const bounds = item.getBoundingClientRect();
    const relativeX = event.clientX - bounds.left;
    const relativeY = event.clientY - bounds.top;
    const xRange = mapRange(0, bounds.width, -1, 1)(relativeX);
    const yRange = mapRange(0, bounds.height, -1, 1)(relativeY);
    x.set(xRange * 20);
    y.set(yRange * 20);
    // console.log(xRange);
  };

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const textX = useTransform(x, (latest) => latest * 0.5);
  const textY = useTransform(y, (latest) => latest * 0.5);

  const circle = useRef(null);
  let timeline = useRef(null);
  let timeoutId = null;

  let alphaBgColor = null;

  const device = useDetectDevice();
  // console.log(device);
  if (bgColor) {
    alphaBgColor = bgColor.replace(")", " / .8)");
  }
  useGSAP(() => {
    timeline.current = gsap.timeline({ paused: true });
    timeline.current
      .to(
        circle.current,
        { top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" },
        "enter"
      )
      .to(
        circle.current,
        { top: "-151%", width: "125%", duration: 0.25 },
        "exit"
      );
  });

  const manageMouseEnter = () => {
    if (timeoutId) clearTimeout(timeoutId);
    timeline.current.tweenFromTo("enter", "exit");
  };

  const manageMouseLeave = () => {
    timeoutId = setTimeout(() => {
      timeline.current.play();
    }, 300);
  };
  return (
    <motion.div
      className={styles.roundedButton}
      onPointerMove={(event) => {
        const item = event.currentTarget;
        setTransform(item, event, x, y);
        device === "desktop" ? manageMouseEnter : () => null;
      }}
      onPointerLeave={(event) => {
        x.set(0);
        y.set(0);
        device === "desktop" ? manageMouseLeave : () => null;
      }}
      onMouseEnter={device === "desktop" ? manageMouseEnter : () => null}
      onMouseLeave={device === "desktop" ? manageMouseLeave : () => null}
      style={{
        backgroundColor: bgColor ? alphaBgColor : null,
        overflow: "hidden",
        x,
        y,
      }}
      {...attributes}
    >
      <motion.span style={{ x: textX, y: textY }}>{children}</motion.span>
      <div
        ref={circle}
        style={{
          backgroundColor: bgColor ? bgColor : "var(--clr-accent)",
        }}
        className={styles.circle}
      ></div>
    </motion.div>
  );
}
