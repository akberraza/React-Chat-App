import React, { useState } from "react";
import { Layout, Switch, Button } from "antd";
import { LogoutOutlined, MessageOutlined } from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import MessageInput from "../../components/Chat/MessageInput";
import Sidebar from "../../components/Chat/Sidebar";
import MessageList from "../../components/Chat/MessageList";


const { Sider, Content, Header } = Layout;

const ChatRoom = () => {
  const { logout } = useAuth();
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = (checked) => setDarkMode(checked);

  return (
    <Layout
      style={{
        height: "100vh",
        backgroundColor: darkMode ? "#0d1b2a" : "#f7f7f7",
        transition: "0.3s",
      }}
    >
      <Sider
        width={240}
        style={{
          background: darkMode ? "#0b1320" : "#fff",
          borderRight: "1px solid rgba(0,0,0,0.1)",
          overflowY: "auto",
        }}
      >
        <Sidebar darkMode={darkMode} />
      </Sider>

      <Layout>
        <Header
          style={{
            background: darkMode ? "#0b1320" : "#fff",
            color: darkMode ? "#fff" : "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            borderBottom: "1px solid rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: darkMode ? "#fff" : "#000", margin: 0 }}>
           Chat App <MessageOutlined />
          </h2>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Switch
              checkedChildren="🌙"
              unCheckedChildren="☀️"
              checked={darkMode}
              onChange={toggleTheme}
            />
            <Button
              type="primary"
              icon={<LogoutOutlined />}
              onClick={logout}
              danger
            >
              Logout
            </Button>
          </div>
        </Header>

        <Content
          style={{
            background: darkMode ? "#1b263b" : "#f0f0f0",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "10px 20px",
            overflowY: "auto",
          }}
        >
          <MessageList darkMode={darkMode} />
          <MessageInput darkMode={darkMode} />
        </Content>
      </Layout>
    </Layout>
  );
};

export default ChatRoom;
