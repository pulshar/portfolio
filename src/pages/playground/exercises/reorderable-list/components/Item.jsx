import { useMotionValue, Reorder } from "framer-motion";
import { useShadow } from "./useShadow";
import styles from "./styles.module.scss";

export const Item = ({ item, index }) => {
  const y = useMotionValue(0);
  const boxShadow = useShadow(y);

  return (
    <Reorder.Item
      value={item}
      id={item.id}
      className={styles.listItem}
      style={{ boxShadow, y }}
      dragTransition={{
        min: 0,
        max: 100,
        bounceStiffness: 1000,
        bounceDamping: 40,
      }}
    >
      <div className={styles.title}>
        <span className={styles.number}>{`${index + 1}. `}</span>

        {item.title}
      </div>
      <div className={styles.subtitle}>{item.subtitle}</div>
    </Reorder.Item>
  );
};
