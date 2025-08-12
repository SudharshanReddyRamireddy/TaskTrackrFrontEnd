import React, { Component } from "react";
import { login } from "../../utils/auth";
import { LoadingContext } from "../../context/LoadingContext";
import "./Login.css";

class Login extends Component {
  static contextType = LoadingContext;

  state = {
    email: "",
    password: "",
    error: "",
    showPassword: false,
  };

  componentDidMount() {
    const { setLoading } = this.context;
    setLoading(true);

    // Simulate some initial loading time if needed (e.g. API call, auth check etc)
    setTimeout(() => {
      setLoading(false);
    }, 500); // You can adjust this (or remove if you don't need initial loading delay)
  }

  handleChange = (e) => this.setState({ [e.target.name]: e.target.value });


  handleFocus = () => {
  if (this.state.error) {
    this.setState({ error: "" });
  }
};


  handleTogglePassword = () => {
    this.setState((prevState) => ({
      showPassword: !prevState.showPassword,
    }));
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = this.state;
    const { setLoading } = this.context;
    if(email === ""){
      alert("INVALID INPUT\n PLEASE ENTER VALID EMAIL.")
      return false;
    }else if(password === ""){
      alert("INVALID INPUT\n PLEASE ENTER VALID PASSWORD.")
      return false;
    }
    setLoading(true);

    fetch("http://localhost:8084/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: email, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid credentials");
        return res.json();
      })
      .then((user) => {
        login(user);
        this.props.history.push("/TaskTrackr");
      })
      .catch((err) => {
        this.setState({ error: err.message });
      })
      .finally(() => {
        this.setState({email: "",password: ""})
        setLoading(false);

      });
  };

  render() {
    const { email, password, error, showPassword } = this.state;

    return (
      <div className="modern-login-container">
        <form className="modern-login-form" onSubmit={this.handleSubmit}>
          <img
            className="modern-logo"
            alt="TaskTrackr Logo"
            src="https://is3-ssl.mzstatic.com/image/thumb/Purple115/v4/ce/7d/97/ce7d97f7-3da0-8d9b-e2c8-f518e1cf8e96/source/512x512bb.jpg"
          />
          <h2 className="modern-title">TaskTrackr Login</h2>

          <input
            type="text"
            name="email"
            value={email}
            placeholder="Email"
            onChange={this.handleChange}
            onFocus={this.handleFocus}  
            className="modern-input"
            autoComplete="username"
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              placeholder="Password"
              onChange={this.handleChange}
              onFocus={this.handleFocus} 
              className="modern-input"
              autoComplete="current-password"
            />
            <span
              className="toggle-password"
              onClick={this.handleTogglePassword}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          <button type="submit" className="modern-login-button">
            Sign In
          </button>

          {error && <p className="modern-error">{error}</p>}
        </form>
      </div>
    );
  }
}

export default Login;
