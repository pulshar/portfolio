import styles from "./ProjectPlaceholder.module.scss";

export default function ProjectPlaceholder({
  media,
  visual,
  title,
  index,
  className = "",
}) {
  const aspectRatio = media?.aspectRatio || "16/10";
  const pattern = visual?.pattern || "enterprise-grid";

  const customStyle = {
    "--project-aspect": aspectRatio,
    "--project-accent": visual?.accent || "var(--clr-brand)",
    "--project-surface-light": visual?.surfaceLight || "var(--clr-surface)",
    "--project-surface-dark": visual?.surfaceDark || "var(--clr-surface)",
  };

  if (media?.src) {
    return (
      <div
        className={`${styles.frame} ${className}`}
        style={customStyle}
      >
        <img
          src={media.src}
          alt={media.alt || title}
          loading="lazy"
          decoding="async"
          className={styles.realImage}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.frame} ${styles.editorialSurface} ${styles[pattern]} ${className}`}
      style={customStyle}
      aria-label={media?.alt || title}
    >
      <div className={styles.canvas} aria-hidden="true">
        {pattern === "enterprise-grid" && (
          <div className={styles.enterpriseMock}>
            <span className={styles.barWide} />
            <div className={styles.enterpriseCols}>
              <span className={styles.sidebarBlock} />
              <div className={styles.cardRow}>
                <span className={styles.cardBlock} />
                <span className={styles.cardBlock} />
                <span className={styles.cardBlock} />
              </div>
            </div>
          </div>
        )}

        {pattern === "tessera-mosaic" && (
          <div className={styles.mosaicGrid}>
            {Array.from({ length: 16 }).map((_, idx) => (
              <span
                key={idx}
                className={`${styles.tessera} ${
                  idx % 5 === 0 || idx === 6 || idx === 9 ? styles.tesseraAccent : ""
                }`}
              />
            ))}
          </div>
        )}

        {pattern === "editorial-frame" && (
          <div className={styles.photoFrame}>
            <span className={styles.photoMat}>
              <span className={styles.photoInner} />
            </span>
          </div>
        )}

        {pattern === "modular-cards" && (
          <div className={styles.modularGrid}>
            <span className={styles.modLarge} />
            <span className={styles.modSmall} />
            <span className={styles.modSmall} />
            <span className={styles.modWide} />
          </div>
        )}

        {pattern === "energy-meter" && (
          <div className={styles.energyVisual}>
            <span className={styles.energyBar} style={{ height: "42%" }} />
            <span className={styles.energyBar} style={{ height: "68%" }} />
            <span className={styles.energyBar} style={{ height: "54%" }} />
            <span className={`${styles.energyBar} ${styles.energyPeak}`} style={{ height: "88%" }} />
            <span className={styles.energyBar} style={{ height: "62%" }} />
          </div>
        )}

        {pattern === "split-compare" && (
          <div className={styles.splitVisual}>
            <span className={styles.splitLeft} />
            <span className={styles.splitDivider} />
            <span className={styles.splitRight} />
          </div>
        )}

        {pattern === "schedule-grid" && (
          <div className={styles.scheduleGrid}>
            {Array.from({ length: 12 }).map((_, idx) => (
              <span
                key={idx}
                className={`${styles.slot} ${
                  idx === 2 || idx === 5 || idx === 8 ? styles.slotActive : ""
                }`}
              />
            ))}
          </div>
        )}

        {pattern === "institutional-columns" && (
          <div className={styles.institutionalLayout}>
            <span className={styles.instHeader} />
            <div className={styles.instCols}>
              <span className={styles.instCol} />
              <span className={styles.instCol} />
              <span className={styles.instCol} />
            </div>
          </div>
        )}
      </div>

      <div className={styles.captionBar}>
        <span className="mono-label">{index}</span>
        <span className={styles.captionTitle}>{title}</span>
      </div>
    </div>
  );
}
