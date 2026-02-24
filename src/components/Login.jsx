import { useState } from "react";
import Footer from "./Footer"
import Header from "./Header"
import { Link, useNavigate } from "react-router-dom";

function Login(){
     const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  //const handleLogin = () => {
    // Simple validation (you can connect DB later)
    //if (username === "nikhitha" && password === "123") {
    //  localStorage.setItem("isLoggedIn", "true");
   // localStorage.setItem("username", username);  
    //  navigate("/products");
   // } else {
    //  alert("Invalid username or password");
   // }
 // };
const handleLogin = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    u => u.username === username && u.password === password
  );

  if (validUser) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);
    navigate("/products");
  } else {
    alert("Invalid username or password");
  }
};
  return (
    <>
      <Header />
      <div style={{ textAlign: "center",padding:"120px"}}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>Login</button>

        New user? <Link to="/signup">Register here</Link>
      </div>
      <Footer />
    </>
  )
}
export default Login