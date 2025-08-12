import React, { Component } from "react";
import "./Pages.css";
import "./dashboard.css";
import { LoadingContext } from "../../context/LoadingContext";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import {
  CircularProgressbar,
  buildStyles
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { getCurrentUser } from "../../utils/auth";

class Dashboard extends Component {
  static contextType = LoadingContext;

  state = {
    username: "",
    userId: null,
    tasks: [],
    percentage: 0,
    overallPercentage: 0,
  };

  componentDidMount() {
    const { setLoading } = this.context;
    const user = getCurrentUser();

    if (user) {
      this.setState(
        {
          username: user.username,
          userId: user.id,
        },
        () => {
          this.fetchDashboardData();
        }
      );
    } else {
      setLoading(false);
      this.props.history.push("/login");
    }
  }

  fetchDashboardData = async () => {
    const { setLoading } = this.context;
    setLoading(true);

    const { userId, username } = this.state;

    try {
      const delay = new Promise((resolve) => setTimeout(resolve, 500));

      const tasksPromise = fetch(`http://localhost:8084/api/tasks/today/username/${username}`)
        .then(res => res.json())
        .then(json => Array.isArray(json) ? json : []);

      const percentagePromise = fetch(`http://localhost:8084/api/tasks/today/username/${username}/percentage`)
        .then(res => res.text())
        .then(text => isNaN(parseFloat(text)) ? 0 : parseFloat(text));

      const overallPercentagePromise = fetch(`http://localhost:8084/api/tasks/overall-completion/${userId}`)
        .then(res => res.text())
        .then(text => isNaN(parseFloat(text)) ? 0 : parseFloat(text));

      const [tasks, percentage, overallPercentage] = await Promise.all([
        tasksPromise, percentagePromise, overallPercentagePromise, delay
      ]);

      this.setState({
        tasks,
        percentage: percentage.toFixed(2),
        overallPercentage: overallPercentage.toFixed(2),
      });

    } catch (error) {
      console.error("Dashboard fetch error:", error);
      this.setState({ tasks: [] });
    } finally {
      setLoading(false);
    }
  };

  getPathColor = (percentage) => {
    if (percentage < 30) return "#e53935"; // red
    if (percentage < 70) return "#ffb300"; // amber
    return "#43a047"; // green
  };

  getCategory = (percentage) => {
    if (percentage < 30) return { label: "Poor", className: "low-category" };
    if (percentage < 70) return { label: "Average", className: "medium-category" };
    return { label: "Excellent", className: "high-category" };
  };

  render() {
    const { tasks, percentage, overallPercentage } = this.state;
    const overall = parseFloat(overallPercentage);
    const category = this.getCategory(overall);

    return (
      <div className="dashboard-container">
        <div className="dashboard-content">
          <h2>Today's Tasks</h2>

          {tasks.length > 0 ? (
            <>
              <div className="percentage-bar">
                <div className="bar">
                  <div className="fill" style={{ width: `${percentage}%` }}></div>
                </div>
                <p>{percentage}% Completed</p>
              </div>

              <div className="task-headers">
                <span>Title</span>
                <span>Status</span>
                <span>Task ID</span>
                <span>Date Issued</span>
              </div>

              <ul className="task-list">
                {tasks.map((task) => (
                  <Link to={`/TaskTrackr/task/${task.id}`} className="task-link" key={task.id}>
                    <li className={`task-row ${task.status ? "completed" : "pending"}`}>
                      <span>{task.title}</span>
                      <span>{task.status ? "✅ Done" : "⏳ Pending"}</span>
                      <span>{task.id}</span>
                      <span>{task.dateOfCreate}</span>
                    </li>
                  </Link>
                ))}
              </ul>
            </>
          ) : (
            <p className="no-task-message">📭 No tasks assigned for today.</p>
          )}
        </div>

        <div className="overal-percentage-container">
          <h2>Overall Completion%</h2>
          <div style={{ width: 120, height: 120 }}>
            <CircularProgressbar
              value={overall}
              text={`${overall}%`}
              styles={buildStyles({
                textColor: "#000",
                pathColor: this.getPathColor(overall),
                trailColor: "#d6d6d6",
              })}
            />
          </div>
          <div className={`category-label ${category.className}`}>
            {category.label}
          </div>
        </div>
      </div>
    );
  }
}

export default Dashboard;
