import React, { useState, useEffect } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";

const Login = () => {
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
      const { email, password } = values;
      const res = await signInWithEmailAndPassword(auth, email, password);
      await updateDoc(doc(db, "users", res.user.uid), {
        status: "online",
        lastSeen: serverTimestamp(),
      });
      message.success("Logged in successfully!");
      navigate("/chat");
    } catch (err) {
      message.error(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: '#f9f9f0',
        textAlign: 'center'

    }}>
      <Card title="Login" 
      style={{ 
        width: 400,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        padding: 20,
        borderRadius: 15

       }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: 'please enter your email!' }]}>
            <Input placeholder="Enter Your Email" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'please enter your password!' }]}
          >
            <Input.Password placeholder="Enter Your Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Login
          </Button>
          <Button type="link" onClick={() => navigate("/signup")} block>
            Don’t have an account? Sign Up
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
