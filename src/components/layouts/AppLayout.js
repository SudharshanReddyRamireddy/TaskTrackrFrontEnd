// components/layouts/AppLayout.js
import React from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Dashboard from "../pages/Dashboard";
import Reports from "../pages/Profile";
import PasswordReset from "../pages/PasswordReset";
import TaskDetails from "../TaskDetails";
import MyTasks from "../pages/MyTasks";
import "./index.css"; // Import your CSS file for styling
import LogOut from "../pages/LogOut";

const AppLayout = () => {
  return (
    <div className="main-page">
      <Header />
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Switch>
            <Route exact path="/TaskTrackr" component={Dashboard} />
            <Route exact path="/TaskTrackr/tasks" component={MyTasks} />
            <Route path="/TaskTrackr/task/:id" component={TaskDetails} />
            <Route path="/TaskTrackr/password-reset" component={PasswordReset} />
            <Route path="/TaskTrackr/profile" component={Reports} />
            <Route path="/TaskTrackr/logout" component={LogOut} />
            <Redirect to="/TaskTrackr" />
          </Switch>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
