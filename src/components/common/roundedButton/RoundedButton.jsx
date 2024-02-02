import { useRef } from "react";
import styles from "./style.module.scss";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useDetectDevice from "../../../hooks/useDetectDevice";

export default function RoundedButton({ children, bgColor, ...attributes }) {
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
        { top: "-150%", width: "125%", duration: 0.25 },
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
    <div
      className={styles.roundedButton}
      style={{
        backgroundColor: bgColor ? alphaBgColor : null,
        overflow: "hidden",
      }}
      onMouseEnter={device === "desktop" ? manageMouseEnter : () => null}
      onMouseLeave={device === "desktop" ? manageMouseLeave : () => null}
      {...attributes}
    >
      {children}
      <div
        ref={circle}
        style={{
          backgroundColor: bgColor ? bgColor : "var(--clr-accent)",
        }}
        className={styles.circle}
      ></div>
    </div>
  );
}
