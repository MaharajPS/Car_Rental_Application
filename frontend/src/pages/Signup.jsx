import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../services/api";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const navigate = useNavigate();

  const handleSignup = async () => {
    const res = await signup({ name, email, password, role });
    if (!res.data) return alert("Signup failed");
    alert("Signup successful. Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Create Account</h2>

        <input placeholder="Full Name" className="w-full border p-2 mb-3"
          onChange={e => setName(e.target.value)} />

        <input placeholder="Email" className="w-full border p-2 mb-3"
          onChange={e => setEmail(e.target.value)} />

        <input type="password" placeholder="Password" className="w-full border p-2 mb-4"
          onChange={e => setPassword(e.target.value)} />

        <div className="mb-4">
          <label className="mr-4">
            <input type="radio" value="USER" checked={role==="USER"}
              onChange={e => setRole(e.target.value)} /> Customer
          </label>
          <label>
            <input type="radio" value="ADMIN" checked={role==="ADMIN"}
              onChange={e => setRole(e.target.value)} /> Car Owner
          </label>
        </div>

        <button onClick={handleSignup}
          className="w-full bg-yellow-400 py-2 rounded font-semibold">
          Sign Up
        </button>
      </div>
    </div>
  );
}
