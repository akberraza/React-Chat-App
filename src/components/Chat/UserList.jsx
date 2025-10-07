import React, { useEffect, useState } from "react";
import { Avatar, List, Typography } from "antd";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import moment from "moment";

const { Text } = Typography;

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
      setUsers(snapshot.docs.map((doc) => doc.data()));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ padding: "10px" }}>
      <Text strong style={{ color: "white", marginBottom: "10px", display: "block" }}>
        Online Users
      </Text>
      <List
        itemLayout="horizontal"
        dataSource={users}
        renderItem={(user) => (
          <List.Item>
            <List.Item.Meta
              avatar={
                <Avatar
                  style={{
                    backgroundColor: user.status === "online" ? "#52c41a" : "gray",
                  }}
                >
                  {user.name?.[0]?.toUpperCase()}
                </Avatar>
              }
              title={
                <Text style={{ color: "white" }}>
                  {user.name}{" "}
                  <span style={{ fontSize: 12, color: "#ccc" }}>
                    {user.status === "online"
                      ? "online"
                      : `last seen ${moment(user.lastSeen?.toDate()).fromNow()}`}
                  </span>
                </Text>
              }
            />
          </List.Item>
        )}
      />
    </div>
  );
};

export default UserList;
