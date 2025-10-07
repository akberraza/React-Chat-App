import React, { useState, useEffect } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/chat"); 
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const { name, email, password } = values;
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", res.user.uid), {
        uid: res.user.uid,
        name,
        email,
        status: "online",
        lastSeen: serverTimestamp(),
      });
      message.success("Account created successfully!");
      navigate("/chat");
    } catch (err) {
      message.error(err.message);
    }
    setLoading(false);
  };

  return (
    <div  style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: '#f9f9f0',
      textAlign: 'center'

    }}>
      <Card title="Sign Up" style={{ width: 400, padding: 20, borderRadius: 15 }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Name" rules={[{ required: true, message: 'please enter your name!'  }]}>
            <Input placeholder="Enter Your Name" />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: 'please enter your email!'  }]}>
            <Input placeholder="Enter Your Email" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'please enter your password!'  }]}
          >
            <Input.Password placeholder="Enter Your Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Sign Up
          </Button>
          <Button type="link" onClick={() => navigate("/login")} block>
            Already have an account? Login
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Signup;
