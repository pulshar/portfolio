import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useDetectDevice from "../../../../hooks/useDetectDevice";
import CircleButton from "../circleButton/CircleButton";
import { ArrowDown } from "lucide-react";
import styles from "./styles.module.scss";

export default function Item({ title, subtitle, link, src, kb }) {
  const container = useRef(null);
  const circleBtn = useRef(null);

  let xMoveCircleBtn = useRef(null);
  let yMoveCircleBtn = useRef(null);

  const device = useDetectDevice();

  useGSAP(() => {
    //Move circleButton
    xMoveCircleBtn.current = gsap.quickTo(circleBtn.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    yMoveCircleBtn.current = gsap.quickTo(circleBtn.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
  });

  const moveItems = (x, y) => {
    xMoveCircleBtn.current(x);
    yMoveCircleBtn.current(y);
  };
  const handleMouseMove = (e) => {
    const rect = container.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    moveItems(x, y);
  };
  const resetCirclePosition = () => {
    const rect = container.current.getBoundingClientRect();
    xMoveCircleBtn.current(rect.width / 2);
    yMoveCircleBtn.current(rect.height / 2);
  };
  return (
    <li className={styles.item}>
      <Link to={`/downloads/${link}`} target="_blank" rel="noopener noreferrer">
        <div className={styles.imageWrapper}>
          <div
            ref={container}
            className={styles.imageOverlay}
            onMouseMove={device === "desktop" ? handleMouseMove : () => null}
            onMouseLeave={
              device === "desktop" ? resetCirclePosition : () => null
            }
          >
            <CircleButton ref={circleBtn} />
            <img src={`images/${src}`} alt={title} />
          </div>
        </div>
        <div className={styles.title}>
          <h3>{title}</h3>
          <ArrowDown />
        </div>
        <div className={styles.subtitle}>
          <p>{subtitle}</p>
          <span>{`${kb}Kb`}</span>
        </div>
      </Link>
    </li>
  );
}
