import React, { useState } from "react";
import { Input, Button } from "antd";
import { SendOutlined, SmileOutlined } from "@ant-design/icons";
import { db } from "../../firebase";
import { addDoc, collection, serverTimestamp, setDoc, doc, deleteDoc } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";
import EmojiPicker from "emoji-picker-react";

const MessageInput = () => {
  const { currentUser } = useAuth();
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);


  const sendMessage = async () => {
  if (!currentUser) {
    console.warn("No user logged in yet!");
    return;
  }
  if (!text.trim()) return;

  await addDoc(collection(db, "messages"), {
    text,
    senderId: currentUser.uid,
    senderName: currentUser.displayName || "Anonymous",
    timestamp: serverTimestamp(),
  });

  setText("");
  await deleteDoc(doc(db, "typing", currentUser.uid));
};


const handleTyping = async (val) => {
  setText(val);
  if (!currentUser) return;

  if (val.length > 0) {
    await setDoc(doc(db, "typing", currentUser.uid), {
      userId: currentUser.uid,
      userName: currentUser.displayName || "Anonymous",
    });
  } else {
    await deleteDoc(doc(db, "typing", currentUser.uid));
  }
};


  const addEmoji = (emojiData) => setText((prev) => prev + emojiData.emoji);

  return (
    <div className="message-input">
      <Input
        value={text}
        onChange={(e) => handleTyping(e.target.value)}
        placeholder="Type a message..."
        suffix={
          <SmileOutlined
            onClick={() => setShowEmoji(!showEmoji)}
            style={{ fontSize: 20, cursor: "pointer" }}
          />
        }
        onPressEnter={sendMessage}
      />
      <Button type="primary" icon={<SendOutlined />} onClick={sendMessage} />
      {showEmoji && (
        <div className="emoji-picker">
          <EmojiPicker onEmojiClick={addEmoji} />
        </div>
      )}
    </div>
  );
};

export default MessageInput;
