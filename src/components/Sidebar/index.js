import { Link, useLocation } from "react-router-dom";
import "./index.css";
import { FaHome, FaUser, FaTasks, FaKey, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/TaskTrackr", icon: <FaHome /> },
    { name: "My Profile", path: "/TaskTrackr/profile", icon: <FaUser /> },
    { name: "Task Manager", path: "/TaskTrackr/tasks", icon: <FaTasks /> },
    { name: "Password Reset", path: "/TaskTrackr/password-reset", icon: <FaKey /> },
    { name: "Log Out", path: "/TaskTrackr/logout", icon: <FaSignOutAlt /> },
  ];

  return (
    <div className="sidebar">
      <div className="logo-container">
        <img
          src="https://th.bing.com/th/id/OIP.H_1RG1-1mQ1KKqrfyqDvjwHaHa?pid=ImgDet&w=191&h=191&c=7"
          alt="Logo"
          className="logo-img"
        />
      </div>
      <div className="">
        {menuItems.map((item) => {
          // Match exact path
          let isActive = location.pathname === item.path;

          // Also mark active if task details page
          if (
            item.path === "/TaskTrackr/tasks" &&
            location.pathname.startsWith("/TaskTrackr/task/")
          ) {
            isActive = true;
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive ? "active" : ""}`}
            >
              <span className="icon">{item.icon}</span>
              <span className="label">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
