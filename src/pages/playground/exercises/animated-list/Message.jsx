export default function Message({
  data,
  handleSelectMessage,
  checked = false,
}) {
  const { id, title, subtitle } = data;

  return (
    <div className="message-container">
      <div
        className={`message-item ${checked ? "active" : ""}`}
        onClick={() => handleSelectMessage(id)}
      >
        <div className="title">{title}</div>
        <div className="subtitle">{subtitle}</div>
      </div>
    </div>
  );
}
