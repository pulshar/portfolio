import styles from "./marqueeScroll.module.scss";

import SliderToLeft from "./SliderToLeft";
import SliderToRight from "./SliderToRight";

export default function LogosMarqueeScroll() {
  return (
    <div className={styles.sliderContainer}>
      <SliderToLeft />
      <SliderToRight />
    </div>
  );
}
