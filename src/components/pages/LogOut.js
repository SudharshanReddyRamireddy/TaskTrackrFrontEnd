import React, { Component } from "react";
import "./LogOut.css";
import { logout, getCurrentUser } from "../../utils/auth";
import { FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { LoadingContext } from "../../context/LoadingContext";

class LogOut extends Component {
  static contextType = LoadingContext;

  state = {
    user: null,
  };

  componentDidMount() {
    const { setLoading } = this.context;
    setLoading(true);

    // simulate loading while opening page
    setTimeout(() => {
      const user = getCurrentUser();
      this.setState({ user });
      setLoading(false);
    }, 500);
  }

  handleLogout = () => {
    const { setLoading } = this.context;
    setLoading(true);

    setTimeout(() => {
      logout();
      setLoading(false);
      this.props.history.push("/login");
    }, 1000);
  };

  handleCancel = () => {
    this.props.history.goBack();
  };

  render() {
    const { user } = this.state;

    return (
      <div className="logout-wrapper">
        <div className="logout-card">
          <div className="logout-icon">
            <FaSignOutAlt size={48} />
          </div>
          <h2>Sign Out</h2>
          <p>Are you sure you want to log out?</p>

          <div className="user-details">
            <FaUserCircle size={24} />
            <span>{user?.name || "User"}</span>
          </div>

          <div className="logout-buttons">
            <button className="btn logout" onClick={this.handleLogout}>
              Yes, Logout
            </button>
            <button className="btn cancel" onClick={this.handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default LogOut;
