import { Signup } from "./SignUp";
import LoginPage from "./AdminLogin";
import { useState } from "react";

export const Home = ({ login }) => {
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      {!showSignup ? (
        <>
          <LoginPage login={login} />
          <p style={{ marginTop: "10px" }}>
            Not registered?{" "}
            <button
              style={{
                background: "transparent",
                border: "none",
                color: "blue",
                textDecoration: "underline",
                cursor: "pointer",
              }}
              onClick={() => setShowSignup(true)}
            >
              Sign up here
            </button>
          </p>
        </>
      ) : (
        <Signup onSignupSuccess={() => setShowSignup(false)} />
      )}
    </div>
  );
};
