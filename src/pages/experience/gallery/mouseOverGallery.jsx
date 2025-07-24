import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./styles.module.scss";

import Item from "./item/Item";
import ItemHover from "./item/ItemHover";
import Modal from "./modal/Modal";

export default function MouseOverGallery({ currentLang }) {
  let items = [];
  currentLang === "en"
    ? (items = [
        {
          title: "Resume",
          src: "en-light.png",
          color: "var(--clr-text-20)",
          subtitle: "Light Mode",
          link: "resume-light.pdf",
          kb: "242",
        },
        {
          title: "Resume",
          src: "en-dark.png",
          color: "var(--clr-text-20)",
          subtitle: "Dark Mode",
          link: "resume-dark.pdf",
          kb: "259",
        },
      ])
    : (items = [
        {
          title: "Currículum",
          src: "es-light.png",
          color: "var(--clr-text-20)",
          subtitle: "Modo claro",
          link: "cv-light.pdf",
          kb: "243",
        },
        {
          title: "Currículum",
          src: "es-dark.png",
          color: "var(--clr-text-20)",
          subtitle: "Modo oscuro",
          link: "cv-dark.pdf",
          kb: "260",
        },
      ]);
  const [modal, setModal] = useState({ active: false, index: 0 });

  const modalContainer = useRef(null);
  const cursor = useRef(null);
  const cursorLabel = useRef(null);

  let xMoveContainer = useRef(null);
  let yMoveContainer = useRef(null);
  let xMoveCursor = useRef(null);
  let yMoveCursor = useRef(null);
  let xMoveCursorLabel = useRef(null);
  let yMoveCursorLabel = useRef(null);

  useEffect(() => {
    //Move Container
    xMoveContainer.current = gsap.quickTo(modalContainer.current, "left", {
      duration: 0.8,
      ease: "power3",
    });
    yMoveContainer.current = gsap.quickTo(modalContainer.current, "top", {
      duration: 0.8,
      ease: "power3",
    });
    //Move cursor
    xMoveCursor.current = gsap.quickTo(cursor.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    yMoveCursor.current = gsap.quickTo(cursor.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    //Move cursor label
    xMoveCursorLabel.current = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    yMoveCursorLabel.current = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.45,
      ease: "power3",
    });
  }, []);

  const moveItems = (x, y) => {
    xMoveContainer.current(x);
    yMoveContainer.current(y);
    xMoveCursor.current(x);
    yMoveCursor.current(y);
    xMoveCursorLabel.current(x);
    yMoveCursorLabel.current(y);
  };

  const manageModal = (active, index, x, y) => {
    moveItems(x, y);
    setModal({ active, index });
  };
  return (
    <>
      <div
        onMouseMove={(e) => {
          moveItems(e.pageX, e.pageY);
        }}
        className={styles.listHover}
      >
        <ul>
          {items.map((item, index) => {
            return (
              <ItemHover
                index={index}
                title={item.title}
                subtitle={item.subtitle}
                link={item.link}
                manageModal={manageModal}
                key={index}
              />
            );
          })}

          <Modal
            modal={modal}
            items={items}
            refs={{ modalContainer, cursor, cursorLabel }}
          />
        </ul>
      </div>
      <div className={styles.list}>
        <ul>
          {items.map((item, index) => {
            return (
              <Item
                title={item.title}
                subtitle={item.subtitle}
                link={item.link}
                key={index}
                src={item.src}
                kb={item.kb}
              />
            );
          })}
        </ul>
      </div>
    </>
  );
}
