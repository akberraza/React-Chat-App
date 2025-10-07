import React from "react";

const TypingIndicator = ({ typingUsers }) => {
  return (
    <div className="typing-indicator">
      {typingUsers.join(", ")} {typingUsers.length > 1 ? "are" : "is"} typing...
    </div>
  );
};

export default TypingIndicator;
