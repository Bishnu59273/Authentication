import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../plugins/custom_css/main.css";

const LoginPage = ({ login, showSignupForm }) => {
  const [userId, setUserId] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("signupDetails"));
    console.log("user:", savedUser);

    if (!savedUser) {
      alert("No account found. Please sign up first.");
      return;
    }
    const decodedEmail = atob(savedUser.email);
    const decodedPassword = atob(savedUser.password);

    if (userId === decodedEmail && pass === decodedPassword) {
      login();
      navigate("/dashboard");
    } else {
      alert("Invalid credentials. Please try again.");
    }
  };

  return (
    <>
      <div className="container login_form">
        <div className="box-form">
          <div className="right">
            <h5>Login</h5>
            <div className="inputs">
              <input
                type="text"
                placeholder="Email"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
            </div>
            <button onClick={handleLogin}>Login</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
