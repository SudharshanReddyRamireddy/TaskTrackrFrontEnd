import React, { Component } from "react";
import "./Profile.css";
import { FaUserCircle, FaEdit, FaSave, FaTimes } from "react-icons/fa";
import { getCurrentUser, login } from "../../utils/auth";
import { LoadingContext } from "../../context/LoadingContext";

class Profile extends Component {
  static contextType = LoadingContext;

  state = {
    user: {
      name: "",
      emailId: "",
      mobileNo: "",
      country: "",
      state: "",
      gender: "",
      dateOfBirth: "",
      role: "",
      address: "",
      company: "",
      username: ""
    },
    photoUrl: null,
    selectedFile: null,
    isEditing: false
  };

  componentDidMount() {
    const { setLoading } = this.context;
    setLoading(true);
    const loggedInUser = getCurrentUser();
    if (loggedInUser) {
      this.fetchUser(loggedInUser.username);
    } else {
      this.props.history.push("/login");
    }
  }

  fetchUser = (username) => {
    const { setLoading } = this.context;
    fetch(`http://localhost:8084/api/users/${username}`)
      .then(res => res.json())
      .then(data => {
        this.setState({ user: data });
        this.fetchPhoto(username); // fetch photo too
      })
      .catch(err => console.error("Fetch error:", err))
      .finally(() => {
        setTimeout(() => setLoading(false), 500);
      });
  };

  fetchPhoto = (username) => {
    fetch(`http://localhost:8084/api/users/${username}/photo`)
      .then(res => {
        if (!res.ok) throw new Error("No photo found");
        return res.blob();
      })
      .then(blob => {
        const url = URL.createObjectURL(blob);
        this.setState({ photoUrl: url });
      })
      .catch(() => {
        this.setState({ photoUrl: null });
      });
  };

  handleFileChange = (e) => {
    this.setState({ selectedFile: e.target.files[0] });
  };

  uploadPhoto = () => {
    const { user, selectedFile } = this.state;
    if (!selectedFile) return alert("Please select a file to upload.");

    const formData = new FormData();
    formData.append("file", selectedFile);

    fetch(`http://localhost:8084/api/users/${user.username}/upload-photo`, {
      method: "POST",
      body: formData
    })
      .then(res => {
        if (!res.ok) throw new Error("Upload failed");
        alert("Photo uploaded successfully");
        this.fetchPhoto(user.username); // refresh displayed photo
        this.setState({ selectedFile: null });
      })
      .catch(err => alert("Photo upload failed: " + err.message));
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      user: { ...prev.user, [name]: value }
    }));
  };

  toggleEdit = () => {
    const { setLoading } = this.context;
    setLoading(true);
    this.setState(prev => ({ isEditing: !prev.isEditing }));
    setTimeout(() => setLoading(false), 500);
  };

  handleSubmit = () => {
    const { user } = this.state;
    fetch(`http://localhost:8084/api/users/update/${user.username}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    })
      .then(res => res.json())
      .then(data => {
        this.setState({ user: data, isEditing: false });
        login(data);
        alert("Profile updated successfully");
      })
      .catch(err => console.error("Update error:", err));
  };

  render() {
    const { user, isEditing, photoUrl } = this.state;
    return (
      <div className="my-profile-card">
        <div className="glass-profile-card">
          <div className="avatar-section">
            {photoUrl ? (
              <img src={photoUrl} alt="Profile" className="avatar-icon" />
            ) : (
              <FaUserCircle className="avatar-icon" />
            )}
            <h2>{user.name}</h2>
            <p className="role">{user.role}</p>

            {isEditing && (
              <div className="upload-section">
                <input type="file" accept="image/*" onChange={this.handleFileChange} />
                <button onClick={this.uploadPhoto} className="upload-btn">Upload Photo</button>
              </div>
            )}
          </div>

          <div className="info-section-grid">
            <div className="info-column">
              {["name", "dateOfBirth", "gender", "emailId", "mobileNo"].map(field => (
                <div key={field} className="info-row">
                  <label>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name={field}
                      value={user[field] || ""}
                      onChange={this.handleChange}
                    />
                  ) : (
                    <span>{user[field]}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="info-column">
              {["company", "role", "address", "state", "country"].map(field => (
                <div key={field} className="info-row">
                  <label>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name={field}
                      value={user[field] || ""}
                      onChange={this.handleChange}
                    />
                  ) : (
                    <span>{user[field]}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="button-section">
            {isEditing ? (
              <>
                <button onClick={this.handleSubmit} className="save-btn"><FaSave /> Save</button>
                <button onClick={this.toggleEdit} className="cancel-btn"><FaTimes /> Cancel</button>
              </>
            ) : (
              <button onClick={this.toggleEdit} className="edit-btn"><FaEdit /> Edit Profile</button>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default Profile;
