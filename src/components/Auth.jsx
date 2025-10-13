import React, { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

function Auth({ user }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Google authentication error:", error);
      setError(
        error.code === "auth/popup-closed-by-user"
          ? "Sign-in was cancelled."
          : "An error occurred. Please try again."
      );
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

  const handleAnonymousUpload = () => {
    window.location.hash = "#upload";
    window.dispatchEvent(new CustomEvent("navigateToUpload"));
  };

  if (user) {
    return (
      <div className="auth-section">
        <div className="user-info">
          {user.photoURL ? (
            <img src={user.photoURL} alt="Profile" className="user-avatar" />
          ) : (
            <div className="user-avatar-placeholder">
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
          className="btn-primary" // Using new button class
          disabled={loading}
        >
          {loading ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    );
  }

  return (
    <div className="auth-section">
      <button
        onClick={handleGoogleAuth}
        className="sign-in-btn"
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign In with Google"}
      </button>
      <button onClick={handleAnonymousUpload} className="anonymous-upload-btn">
        View Services
      </button>
      {error && <p className="auth-error">{error}</p>}
    </div>
  );
}

export default Auth;
