import styles from "./styles.module.scss";

import { useRef } from "react";
import Text3D from "./components/Text3D";

export default function PerspectiveText() {
  const plane = useRef(null);
  const maxRotate = 45;

  const manageMouseMove = (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const perspective = window.innerWidth * 4;
    const rotateX = maxRotate * x - maxRotate / 2;
    const rotateY = (maxRotate * y - maxRotate / 2) * -1;
    plane.current.style.transform = `perspective(${perspective}px) rotateX(${rotateY}deg) rotateY(${rotateX}deg)`;
  };

  return (
    <div
      onMouseMove={(e) => {
        manageMouseMove(e);
      }}
      className={styles.exerciseWrapper}
    >
      <div ref={plane} className={styles.body}>
        <Text3D primary={"Embrace"} secondary={"Embrace"} />
        <Text3D primary={"change"} secondary={"change"} />
        <Text3D primary={"with"} secondary={"with"} />
        <Text3D primary={"grace."} secondary={"grace."} />
      </div>
    </div>
  );
}
