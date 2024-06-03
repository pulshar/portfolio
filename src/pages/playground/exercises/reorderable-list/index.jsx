import { useEffect, useState } from "react";
import { Reorder } from "framer-motion";
import { dummyData } from "./data";
import { Item } from "./components/Item";
import styles from "./styles.module.scss";

export default function ReorderableList() {
  const [items, setItems] = useState(dummyData);
  const [listId, setListId] = useState(0);
  useEffect(() => {
    function handleResize() {
      const { innerWidth, innerHeight } = window;
      innerWidth > innerHeight
        ? setListId(innerWidth - innerHeight)
        : setListId(innerHeight - innerWidth);
    }

    // Attach the event listener to the window object
    window.addEventListener("resize", handleResize);

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <div className={styles.exerciseWrapper}>
      <div className={styles.wrapper}>
        <div className={`${styles.listBg} ${listId}`}>
          {/* <div className={styles.header}>This is a header</div> */}

          <Reorder.Group
            axis="y"
            onReorder={setItems}
            values={items}
            className={styles.list}
            // hack to force rerender onResize
            key={listId}
          >
            {items.map((item, index) => (
              <Item key={item.id} item={item} index={index} />
            ))}
          </Reorder.Group>
        </div>
      </div>
    </div>
  );
}
