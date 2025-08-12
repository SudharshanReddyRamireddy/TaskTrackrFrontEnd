import React, { Component } from "react";
import "./PasswordReset.css";
import { FaLock, FaSave } from "react-icons/fa";
import { LoadingContext } from "../../context/LoadingContext";


class ResetPassword extends Component {
  static contextType = LoadingContext;

  state = {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    message: "",
    error: ""
  };


  componentDidMount() {
      const { setLoading } = this.context;
      setLoading(true);
  
      // simulate loading while opening page
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value, message: "", error: "" });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { oldPassword, newPassword, confirmPassword } = this.state;

    if (newPassword !== confirmPassword) {
      this.setState({ error: "New passwords do not match." });
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      this.setState({ error: "User not found. Please login again." });
      return;
    }

    try {
      const res = await fetch(`http://localhost:8084/api/users/reset-password/${user.username}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword, newPassword })
      });

      if (res.ok) {
        this.setState({
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
          message: "Password updated successfully.",
          error: ""
        });
      } else {
        const text = await res.text();
        this.setState({ error: text || "Failed to reset password." });
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: "Network error." });
    }
  };

  render() {
    const { oldPassword, newPassword, confirmPassword, message, error } = this.state;

    return (
      <div className="reset-password-container">
        <div className="reset-password-card glass-card">
          <h2><FaLock /> Reset Password</h2>
          <form onSubmit={this.handleSubmit}>
            <label>Old Password</label>
            <input
              type="password"
              name="oldPassword"
              value={oldPassword}
              onChange={this.handleChange}
              required
            />

            <label>New Password</label>
            <input
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={this.handleChange}
              required
            />

            <label>Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={this.handleChange}
              required
            />

            {message && <div className="success-msg">{message}</div>}
            {error && <div className="error-msg">{error}</div>}

            <button type="submit" className="reset-btn">
              <FaSave /> Update Password
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default ResetPassword;
