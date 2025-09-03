import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { Link } from "react-router-dom";
import useDetectDevice from "../../../../hooks/useDetectDevice";
import CircleButton from "../circleButton/CircleButton";
import styles from "./styles.module.scss";

export default function Item({ title, link, src, tags }) {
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
      <Link to={link} target="_blank" rel="noopener noreferrer">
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
            <img src={`images/links/${src}`} alt={title} />
          </div>
        </div>
        <div className={styles.title}>
          <h3>{title}</h3>
        </div>
        <div className={styles.subtitle}>
          <div className={styles.badgeList}>
            {tags.map((tag, i) => (
              <span className={styles.badge} key={i}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </li>
  );
}
