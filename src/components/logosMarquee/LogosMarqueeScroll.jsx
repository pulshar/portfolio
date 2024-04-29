import styles from "./marqueeScroll.module.scss";

import SliderToLeft from "./sliderToLeft";
import SliderToRight from "./sliderToRight";

export default function LogosMarqueeScroll() {
  return (
    <div className={styles.sliderContainer}>
      <SliderToLeft />
      <SliderToRight />
    </div>
  );
}
