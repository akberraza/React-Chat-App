import React, { useState, useEffect } from "react";
import { Layout, Input, Button, message, Switch, Tooltip } from "antd";
import { SendOutlined, LogoutOutlined, BulbOutlined, MoonOutlined } from "@ant-design/icons";
import { db, auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc
} from "firebase/firestore";
import Sidebar from "./Sidebar";
import "../../style.css";
import { useNavigate } from "react-router-dom";

const { Header, Content } = Layout;

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [typing, setTyping] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/login");
      } else {
        await updateDoc(doc(db, "users", user.uid), {
          status: "online",
          lastSeen: serverTimestamp(),
        });
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("createdAt"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let msgs = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() });
      });
      setMessages(msgs);
    });
    return () => unsubscribe();
  }, []);

  const handleSend = async () => {
    if (newMsg.trim() === "") return;

    await addDoc(collection(db, "messages"), {
      text: newMsg,
      uid: currentUser.uid,
      email: currentUser.email,
      createdAt: serverTimestamp(),
    });

    setNewMsg("");
    setTyping(false);
  };

  const handleLogout = async () => {
    try {
      await updateDoc(doc(db, "users", currentUser.uid), {
        status: "offline",
        lastSeen: serverTimestamp(),
      });
      await logout();
      message.success("Logged out successfully!");
      navigate("/login");
    } catch (err) {
      message.error(err.message);
    }
  };

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";
    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(`${theme}-mode`);
    localStorage.setItem("theme", theme);
  }, [isDarkMode]);

  return (
    <Layout style={{ height: "100vh" }}>
      <Sidebar currentUser={currentUser} />

      <Layout>
        <Header
          className="chat-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "rgb(29 170 97)"
          }}
        >
          <h2 style={{ color: "white", margin: 0 }}></h2>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Switch
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<BulbOutlined />}
              checked={isDarkMode}
              onChange={() => setIsDarkMode(!isDarkMode)}
            />
            
            <Button
              icon={<LogoutOutlined />}
              type="primary"
              danger
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </Header>

        <Content className="chat-content" >
          <div className="message-list">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-bubble ${
                  msg.uid === currentUser?.uid ? "sent" : "received"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {typing && <div className="typing-indicator">Someone is typing...</div>}

          <div className="message-input">
            <Input
              placeholder="Type a message..."
              value={newMsg}
              onChange={(e) => {
                setNewMsg(e.target.value);
                setTyping(true);
              }}
              onPressEnter={handleSend}
            />
            <Button
              type="primary"
              shape="circle"
              icon={<SendOutlined />}
              onClick={handleSend}
            />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default Dashboard;
