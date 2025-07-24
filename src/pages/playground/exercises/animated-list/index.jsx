import { Mail, Trash, ListChecks } from "lucide-react";
import "./styles.scss";
import { useState } from "react";
import Message from "./Message";
import { dummyData } from "./data";
import { generateMessage } from "./utils";
import AnimatedItem from "./AnimatedItem/AnimatedItem";
import { AnimatePresence } from "framer-motion";
import Tooltip from "./Tooltip/Tooltip";
import AnimatedBadge from "./AnimatedBadge/AnimatedBadge";

const initialData = dummyData.slice(0, 5);

export default function AnimatedList() {
  const [messages, setMessages] = useState(initialData);
  const [selectedMessages, setSelectedMessages] = useState([]);

  const addNewMessage = () => {
    const newMsg = generateMessage();
    setMessages([newMsg, ...messages]);
  };
  const removeSelectedMessages = () => {
    const updatedMessages = messages.filter(
      (msg) => !selectedMessages.includes(msg.id)
    );
    setMessages(updatedMessages);
    setSelectedMessages([]);
  };

  const handleSelectMessage = (id) => {
    if (selectedMessages.includes(id)) {
      setSelectedMessages(selectedMessages.filter((msg) => msg !== id));
    } else {
      setSelectedMessages([...selectedMessages, id]);
    }
  };

  const selectAll = () => {
    if (selectedMessages.length === messages.length) {
      setSelectedMessages([]); // unselect all
      return;
    }
    setSelectedMessages(messages.map((msg) => msg.id)); // select all
  };
  return (
    <div className="exerciseWrapper">
      <div className="wrapper">
        <div className="message-inbox">
          <div className="header">
            <div className="l-side">
              <Tooltip tooltipText="Add message">
                <button className="btn" onClick={addNewMessage}>
                  <Mail size={21} />
                </button>
              </Tooltip>
            </div>
            <div className="r-side">
              <AnimatePresence>
                {selectedMessages.length > 0 && (
                  <AnimatedBadge>
                    <div className="notif-label">
                      <span>{selectedMessages.length}</span>
                    </div>
                  </AnimatedBadge>
                )}
              </AnimatePresence>
              <Tooltip
                tooltipText={
                  selectedMessages.length !== messages.length ||
                  messages.length === 0
                    ? "Select all"
                    : "Unselect all"
                }
                className={messages.length === 0 ? "disabled" : ""}
              >
                <button className="btn" onClick={selectAll}>
                  <ListChecks size={21} />
                </button>
              </Tooltip>
              <Tooltip
                tooltipText="Delete selected"
                className={selectedMessages.length === 0 ? "disabled" : ""}
              >
                <button className="btn" onClick={removeSelectedMessages}>
                  <Trash size={21} />
                </button>
              </Tooltip>
            </div>
          </div>
          <ul className="message-list">
            <AnimatePresence>
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <AnimatedItem key={msg.id}>
                    <Message
                      key={msg.id}
                      data={msg}
                      checked={selectedMessages.includes(msg.id)}
                      handleSelectMessage={handleSelectMessage}
                    />
                  </AnimatedItem>
                ))
              ) : (
                <AnimatedItem>
                  <div className="no-messages">
                    <span>You have no messages.</span>
                  </div>
                </AnimatedItem>
              )}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}
