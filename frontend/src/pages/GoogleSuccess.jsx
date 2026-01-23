import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function GoogleSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const userId = params.get("userId");

    if (!userId) {
      alert("Google login failed");
      navigate("/login");
      return;
    }

    axios.get(`http://localhost:8080/auth/user/${userId}`)
      .then(res => {
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/cars");
      })
      .catch(() => {
        alert("Unable to fetch user");
        navigate("/login");
      });

  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow text-center">
        <h2 className="text-2xl font-bold">Logging you in...</h2>
      </div>
    </div>
  );
}
