import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import "./index.css";
import { LoadingContext } from "../../context/LoadingContext";

class TaskDetails extends Component {
  static contextType = LoadingContext;
  state = {
    task: null,
    status: false,
  };

  componentDidMount() {
    const { match } = this.props;
    const taskId = match.params.id;
    this.fetchTask(taskId);

  }

  fetchTask = (id) => {
    const { setLoading } = this.context;
    setLoading(true);

    fetch(`http://localhost:8084/api/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => {
        this.setState({ task: data, status: data.status });
        setTimeout(() => {
          setLoading(false);
        }, 500);
      })
      .catch((err) => {
        //console.error("Task fetch error:", err);
        setTimeout(() => {
          setLoading(false);
        }, 500);
      });
  };


  handleStatusChange = (e) => {
    this.setState({ status: e.target.checked });
  };

  handleSave = () => {
    const { task, status } = this.state;
    fetch(`http://localhost:8084/api/tasks/update-status/${task.id}/${status}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        this.setState({ task: data });
        alert("✅ Task status updated successfully");
      })
      .catch((err) => console.error("Update error:", err));
  };

  handleBack = () => {
    this.props.history.goBack();
  };

  render() {
    const { task, status } = this.state;

    if (!task) return <p className="loading">Loading task details...</p>;

    return (
      <div className="task-detail-page">
        <div className="task-header">
          <h1>📝 Task Details</h1>
          <p>Below is the detailed view of your assigned task.</p>
        </div>

        <div className="task-detail-card">
          <div className="section">
            <h3>📌 Overview</h3>
            <p><strong>Title:</strong> {task.title}</p>
            <p><strong>Description:</strong> {task.description}</p>
          </div>

          <div className="section">
            <h3>📅 Meta Information</h3>
            <p><strong>Issued On:</strong> {task.dateOfCreate}</p>
            <p><strong>Due Date:</strong> {task.dueDate}</p>
            <p><strong>Task ID:</strong> {task.id}</p>
          </div>


          <div className="section status-section">
            <h3>✅ Status</h3>
            <label className="switch-container">
              <input
                type="checkbox"
                checked={status}
                onChange={this.handleStatusChange}
              />
              <span className="slider"></span>
              <span className="status-label">
                {status ? "Completed" : "Pending"}
              </span>
            </label>
          </div>

          <div className="actions">
            <button className="save-btn" onClick={this.handleSave}>Save</button>
            <button className="back-btn" onClick={this.handleBack}>Back</button>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(TaskDetails);
