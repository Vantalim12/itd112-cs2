import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

function Auth({ user }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error("Authentication error:", error);
      setError(getErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError("");

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Google authentication error:", error);
      setError(getErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      setError("Failed to log out");
    }
  };

  const getErrorMessage = (errorCode) => {
    switch (errorCode) {
      case "auth/user-not-found":
        return "No account found with this email";
      case "auth/wrong-password":
        return "Incorrect password";
      case "auth/email-already-in-use":
        return "An account with this email already exists";
      case "auth/weak-password":
        return "Password should be at least 6 characters";
      case "auth/invalid-email":
        return "Invalid email address";
      case "auth/popup-closed-by-user":
        return "Google sign-in was cancelled";
      default:
        return "An error occurred. Please try again.";
    }
  };

  // If user is logged in, show user info and logout button
  if (user) {
    return (
      <div className="auth-section">
        <div className="user-info">
          {user.photoURL ? (
            <img src={user.photoURL} alt="Profile" className="user-avatar" />
          ) : (
            <div
              className="user-avatar"
              style={{
                background: "#0088FE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "1.2rem",
              }}
            >
              {user.email?.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="user-details">
            <div className="user-name">{user.displayName || "User"}</div>
            <div className="user-email">{user.email}</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="sign-out-btn"
          disabled={loading}
        >
          {loading ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    );
  }

  // If user is not logged in, show sign-in button
  return (
    <div className="auth-section">
      <button
        onClick={handleGoogleAuth}
        className="sign-in-btn"
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign In with Google"}
      </button>
      {error && (
        <p style={{ color: "#ff6b6b", fontSize: "0.85rem", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Auth;
