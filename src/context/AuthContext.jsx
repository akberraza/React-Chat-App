import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        updateDoc(doc(db, "users", user.uid), { status: "online" }).catch(console.error);
      } else if (currentUser) {
        updateDoc(doc(db, "users", currentUser.uid), {
          status: "offline",
          lastSeen: serverTimestamp(),
        }).catch(console.error);
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const logout = async () => {
    if (currentUser) {
      try {
        await updateDoc(doc(db, "users", currentUser.uid), {
          status: "offline",
          lastSeen: serverTimestamp(),
        });
      } catch (err) {
        console.error("Error updating user status:", err);
      }
    }

    await signOut(auth);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

import App from "../App";
export default function WrappedApp() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
