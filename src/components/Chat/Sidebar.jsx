import React, { useEffect, useState } from "react";
import { Avatar, Typography } from "antd";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import "../../style.css";

const Sidebar = ({ currentUser, isDarkMode }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
      const onlineUsers = snapshot.docs
        .map((doc) => doc.data())
        .filter((u) => u.uid !== currentUser?.uid);
      setUsers(onlineUsers);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const colors = {
    background: isDarkMode ? "#1f1f1f" : "#f0f2f5",
    headerBorder: isDarkMode ? "#2a3942" : "#ccc",
    text: isDarkMode ? "white" : "#000",
    subText: isDarkMode ? "#aaa" : "#555",
    userBg: isDarkMode ? "#202c33" : "#e6f7ff",
  };

  return (
    <div
      className="chat-sider"
      style={{
        background: colors.background,
        color: colors.text,
        minHeight: "100vh",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          padding: "20px",
          borderBottom: `1px solid ${colors.headerBorder}`,
          textAlign: "center",
        }}
      >
        <h2 style={{ color: colors.text }}>Chats</h2>
      </div>

      <div style={{ padding: "10px" }}>
        {users.length > 0 ? (
          users.map((u, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "12px",
                cursor: "pointer",
                padding: "6px 8px",
                borderRadius: "8px",
                background:
                  u.status === "online" ? colors.userBg : "transparent",
                transition: "background 0.3s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <Avatar
                  src={u.photoURL || ""}
                  style={{
                    backgroundColor: "#12a850ff",
                    marginRight: "10px",
                  }}
                >
                  {u.email?.[0]?.toUpperCase()}
                </Avatar>
                <Typography.Text style={{ color: colors.text }}>
                  {u.email}
                </Typography.Text>
              </div>

              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: u.status === "online" ? "#4caf50" : "#aaa",
                }}
              ></div>
            </div>
          ))
        ) : (
          <Typography.Text style={{ color: colors.subText }}>
            No users online...
          </Typography.Text>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
