import React, { useEffect, useState } from "react";
import { List, Avatar, Typography } from "antd";
import { onSnapshot, collection, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

const { Text } = Typography;

const MessageList = () => {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(collection(db, "messages"), orderBy("timestamp", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <Text type="secondary">Loading messages...</Text>
      </div>
    );
  }

  return (
    <List
      className="message-list"
      dataSource={messages}
      renderItem={(msg) => {
        const isMyMessage = msg.userId === currentUser?.uid;

        return (
          <List.Item
            style={{
              display: "flex",
              flexDirection: isMyMessage ? "row-reverse" : "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Avatar
              src={msg.photoURL || "https://i.pravatar.cc/40"}
              alt="User Avatar"
              style={{ margin: "0 10px" }}
            />
            <div
              style={{
                background: isMyMessage ? "#1677ff" : "#f5f5f5",
                color: isMyMessage ? "#fff" : "#000",
                padding: "10px 14px",
                borderRadius: 10,
                maxWidth: "70%",
                wordBreak: "break-word",
              }}
            >
              <Text strong>{msg.displayName}</Text>
              <br />
              <Text>{msg.text}</Text>
              {msg.timestamp && (
                <div style={{ fontSize: 10, marginTop: 4, opacity: 0.7 }}>
                  {new Date(msg.timestamp.toDate()).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              )}
            </div>
          </List.Item>
        );
      }}
    />
  );
};

export default MessageList;
