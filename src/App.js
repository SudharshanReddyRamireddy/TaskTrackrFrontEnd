import React, { Component } from "react";
import { BrowserRouter as Router, Route, Switch, Redirect } from "react-router-dom";
import { isAuthenticated } from "./utils/auth";
import AppLayout from "./components/layouts/AppLayout";
import Login from "./components/pages/Login";
import Loader from "./components/Loader";
import { LoadingProvider } from "./context/LoadingContext";

class App extends Component {
  render() {
    return (
      <LoadingProvider>
        <Router>
          <Loader />
          <Switch>
            <Route exact path="/login" component={Login} />
            <Route
              path="/"
              render={(props) =>
                isAuthenticated() ? (
                  <AppLayout {...props} />
                ) : (
                  <Redirect to="/login" />
                )
              }
            />
          </Switch>
        </Router>
      </LoadingProvider>
    );
  }
}

export default App;
