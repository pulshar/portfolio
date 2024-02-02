export const bgImage = {
  initial: { scaleX: 0, transformOrigin: "left" },
  enter: {
    scaleX: 1,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
};

export const image = {
  initial: { opacity: 0, x: 100 },
  enter: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.35, ease: [0.76, 0, 0.24, 1] },
  },
};

export const svg = {
  initial: { opacity: 0, scale: 0.5, rotate: 0 },
  enter: {
    opacity: 1,
    scale: 1,
    rotate: 360,
    transition: { duration: 0.8, delay: 0.45, ease: [0.17, 0.67, 0.22, 1] },
  },
};
