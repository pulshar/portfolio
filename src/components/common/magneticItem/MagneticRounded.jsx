import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useDetectDevice from "../../../hooks/useDetectDevice";

import { motion, useMotionValue, useTransform } from "framer-motion";
import styles from "./styles.module.scss";

export default function MagneticRounded({
  children,
  bgColor,
  bgColorHover,
  isSticky = false,
  ...attributes
}) {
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
  const magnetic = useRef(null);

  const device = useDetectDevice();
  // console.log(device);

  const manageMouseEnter = () => {
    if (timeoutId) clearTimeout(timeoutId);
    timeline.current.tweenFromTo("enter", "exit");
  };

  const manageMouseLeave = () => {
    timeoutId = setTimeout(() => {
      timeline.current.play();
    }, 300);
  };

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
  useEffect(() => {
    // console.log(children)
    const el = magnetic.current;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } =
        magnetic.current.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.35);
      yTo(y * 0.35);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    const xTo = gsap.quickTo(magnetic.current, "x", {
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });
    const yTo = gsap.quickTo(magnetic.current, "y", {
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      ref={magnetic}
      className={styles.roundedButton}
      onPointerMove={(event) => {
        if (isSticky) {
          if (device === "desktop") {
            const item = event.currentTarget;
            setTransform(item, event, x, y);
          }
        }
      }}
      onPointerLeave={() => {
        if (isSticky) {
          x.set(0);
          y.set(0);
        }
      }}
      onMouseEnter={device === "desktop" ? manageMouseEnter : () => null}
      onMouseLeave={device === "desktop" ? manageMouseLeave : () => null}
      style={{
        backgroundColor: bgColor ? bgColor : null,
        overflow: "hidden",
      }}
      {...attributes}
    >
      <motion.span style={{ x: textX, y: textY }}>{children}</motion.span>
      <div
        ref={circle}
        style={{
          backgroundColor: bgColorHover ? bgColorHover : "var(--clr-accent)",
        }}
        className={styles.circle}
      ></div>
    </motion.div>
  );
}
