import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ChooseRole() {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const userId = params.get("userId");

  const [role, setRole] = useState("USER");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!userId) {
      alert("Google login failed (UserId missing)");
      navigate("/login");
      return;
    }

    axios.get(`http://localhost:8080/auth/user/${userId}`)
      .then(res => setUser(res.data))
      .catch(() => {
        alert("User not found");
        navigate("/login");
      });
  }, [userId]);

  const handleSubmit = async () => {
    try {
      await axios.put(`http://localhost:8080/auth/update-role/${userId}?role=${role}`);

      const me = await axios.get(`http://localhost:8080/auth/user/${userId}`);
      localStorage.setItem("user", JSON.stringify(me.data));

      navigate("/cars");
    } catch (err) {
      console.error(err);
      alert("Role update failed");
    }
  };

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow rounded-lg p-8 w-[420px]">
        <h2 className="text-2xl font-bold mb-2">Choose Account Type</h2>

        <p className="text-gray-600 mb-4">
          Welcome <b>{user.name}</b> 👋
        </p>

        <div className="space-y-3">
          <label className="flex items-center gap-3 border p-3 rounded cursor-pointer">
            <input
              type="radio"
              name="role"
              value="USER"
              checked={role === "USER"}
              onChange={(e) => setRole(e.target.value)}
            />
            <div>
              <p className="font-semibold">Customer</p>
              <p className="text-sm text-gray-600">Rent cars and book instantly</p>
            </div>
          </label>

          <label className="flex items-center gap-3 border p-3 rounded cursor-pointer">
            <input
              type="radio"
              name="role"
              value="ADMIN"
              checked={role === "ADMIN"}
              onChange={(e) => setRole(e.target.value)}
            />
            <div>
              <p className="font-semibold">Car Owner</p>
              <p className="text-sm text-gray-600">Add / manage your cars</p>
            </div>
          </label>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-semibold"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
