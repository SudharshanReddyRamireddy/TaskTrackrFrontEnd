import React, { Component } from "react";
import "./index.css";
import { getCurrentUser } from "../../utils/auth";

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: getCurrentUser(),        // ✅ memoized at init
      photoUrl: null                 // stores the object URL
    };
  }

  componentDidMount() {
    const { user } = this.state;
    if (user && user.username) {
      fetch(`http://localhost:8084/api/users/${user.username}/photo`)
        .then((res) => {
          if (!res.ok) throw new Error("No profile photo found");
          return res.blob();
        })
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          this.setState({ photoUrl: url });
        })
        .catch(() => {
          this.setState({ photoUrl: null }); // fallback to initial
        });
    }
  }

  render() {
    const { user, photoUrl } = this.state;
    const userName = user?.name || "Guest";
    const firstLetter = userName.charAt(0);

    return (
      <nav className="navbar">
        <div className="navbar-logo">Task<span>Trackr</span></div>
        <div className="user-profile">
          {photoUrl ? (
            <img src={photoUrl} alt="User" className="user-avatar" />
          ) : (
            <div className="user-name">{firstLetter}</div>
          )}
        </div>
      </nav>
    );
  }
}

export default Header;
