import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    if (role === "admin") navigate("/admin");
    else if (role === "agent") navigate("/agent");
    else if (role === "tourist") navigate("/tourist");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Gujarat Tourism Login</h1>
      <button onClick={() => handleLogin("admin")}>Login as Admin</button>
      <button onClick={() => handleLogin("agent")}>Login as Agent</button>
      <button onClick={() => handleLogin("tourist")}>Login as Tourist</button>
    </div>
  );
};

export default Login;
