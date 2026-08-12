import { useAuth } from "../../context/AuthContext";
import Button from "../common/Button";

import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error(error);
    }
  };

  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1
          className="text-2xl font-bold text-blue-600"
          onClick={() => navigate("/")}
        >
          📝 Notes App
        </h1>

        {/* Right Side */}
        {/* Right Side */}
        <div className="flex items-center gap-6">
          <Link
            to="/archive"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Archive
          </Link>

          <div className="text-right">
            <p className="text-sm text-gray-500">Welcome,</p>

            <p className="font-semibold">{user?.name}</p>
          </div>

          <Button onClick={handleLogout}>Logout</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
