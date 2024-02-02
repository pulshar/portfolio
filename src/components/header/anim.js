export const menuSlide = {
  initial: { x: "calc(100% + 100px)" },
  enter: { x: "0", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
  exit: {
    x: "calc(100% + 100px)",
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
};

export const slide = {
  initial: { x: 80, opacity: 0 },
  enter: (i) => ({
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
  exit: (i) => ({
    x: 80,
    opacity: 0,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
};

export const scale = {
  open: {
    opacity: 1,
    width: "40px",
    transition: { duration: 0.1, delay: 0.5 },
  },
  closed: {
    opacity: 0,
    width: "0",
    transition: { duration: 0.2 },
  },
};

export const btnToggle = {
  initial: { scale: 0 },
  enter: {
    scale: 1,
    transition: { type: "spring", bounce: 0.6, duration: 0.8 },
    // transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
};
