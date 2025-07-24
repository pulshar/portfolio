import "./tooltip.scss";

export default function Tooltip({
  children,
  tooltipText = "Tooltip Text",
  position = "top",
  className = "",
}) {
  return (
    <div className={`tooltip-trigger ${className}`}>
      {children}
      <div className={`tooltip tooltip-${position}`}>{tooltipText}</div>
    </div>
  );
}
