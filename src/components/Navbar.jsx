import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar({ onToggleSidebar }) {
  const navigate = useNavigate();

  function handleLogout() {
    sessionStorage.removeItem("auth");
    navigate("/");
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full bg-blue-500 shadow px-4 py-3 flex items-center justify-between"
    >
      <div className="flex items-center gap-4 ">
        <button
          className="p-2 rounded hover:bg-gray-100"
          onClick={onToggleSidebar}
          aria-label="toggle sidebar"
        >
          ☰
        </button>

        <Link to="/catalogue" className="text-lg font-bold">
          Product Catalogue
        </Link>
      </div>

      <div className="flex items-center gap-3">
        {/* <div className="text-sm text-gray-600">Swapnil</div> */}
        <img
          src="https://thumbs.dreamstime.com/b/vector-illustration-avatar-dummy-logo-collection-image-icon-stock-isolated-object-set-symbol-web-137160339.jpg"
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover border-2 border-gray-300"
        />

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1 bg-red-500 text-white rounded"
          onClick={handleLogout}
        >
          Logout
        </motion.button>
      </div>
    </motion.nav>
  );
}
