import React, { Component } from "react";

class HeaderComponent extends Component {
  render() {
    return (
      <header>
        <nav className="navbar navbar-expand-md navbar-dark bg-dark mt-3 p-3">
          <div className="container">
            <a
              href="https://www.linkedin.com/in/savalam-akhil-95881a245/"
              className="navbar-brand text-white"
            >
              Employee Management App
            </a>
          </div>
        </nav>
      </header>
    );
  }
}

export default HeaderComponent;
