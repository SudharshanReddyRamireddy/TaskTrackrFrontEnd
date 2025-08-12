import React, { Component } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import './MyTasks.css';
import { LoadingContext } from "../../context/LoadingContext";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

class MyTasks extends Component {
  static contextType = LoadingContext;

  state = {
    selectedDate: new Date(),
    tasks: []
  };

  componentDidMount() {
    const { setLoading } = this.context;
    setLoading(true);
    this.fetchTasksByDate(this.state.selectedDate);
  }

  handleDateChange = (date) => {
    const { setLoading } = this.context;
    this.setState({ selectedDate: date }, () => {
      setLoading(true);
      this.fetchTasksByDate(date);
    });
  };

  fetchTasksByDate = (date) => {
    const { setLoading } = this.context;

    const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

    const user = JSON.parse(localStorage.getItem("user"));

    fetch(`http://localhost:8084/api/tasks/by-date/${user.username}?date=${formattedDate}`)
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then(data => {
        this.setState({ tasks: data });
      })
      .catch(err => {
        console.error("Error fetching tasks:", err);
        this.setState({ tasks: [] });
      })
      .finally(() => {
        setTimeout(() => {
              setLoading(false);
            }, 500);
      });
  };

  render() {
    const { selectedDate, tasks } = this.state;
    
    return (
      <div className="date-task-filter-container">
        <div className="calendar-section">
          <h2>Select a Date to View Tasks</h2>
          <Calendar
            onChange={this.handleDateChange}
            value={selectedDate}
          />
        </div>

        <div className="tasks-section">
          <h3>Tasks for {selectedDate.toDateString()}</h3>
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks found for this date.</p>
          ) : (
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
          )}
        </div>
      </div>
    );
  }
}

export default MyTasks;
