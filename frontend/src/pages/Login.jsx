import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:8080/auth/login", {
      email, password
    });

    if (!res.data) {
      alert("Invalid credentials");
      return;
    }

    localStorage.setItem("user", JSON.stringify(res.data));
    navigate("/cars");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Sign In</h2>
        <input placeholder="Email" className="w-full border p-2 mb-3"
          onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full border p-2 mb-4"
          onChange={e => setPassword(e.target.value)} />

        <button onClick={handleLogin}
          className="w-full bg-yellow-400 py-2 rounded font-semibold">
          Sign In
        </button>

        <a href="http://localhost:8080/oauth2/authorization/google">
          <button className="w-full border py-2 rounded mt-3">
            Continue with Google
          </button>
        </a>

        <p className="text-center text-sm mt-3">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
