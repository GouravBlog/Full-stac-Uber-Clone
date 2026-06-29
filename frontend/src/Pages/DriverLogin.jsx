import React from "react";
import Topbar from "../Components/Topbar";
import { NavLink } from "react-router-dom";
import "./DriverLogin.css";

const DriverLogin = () => {
  return (
    <>
      <h1>
        Uber <i class="fa-solid fa-arrow-right"></i>{" "}
      </h1>
      <form>
        <div className="form-control">
          <label htmlFor="">What's your email</label>
          <input type="text" placeholder="email@example.com" />
        </div>
        <div className="form-control">
          <label htmlFor="">Enter Password</label>
          <input type="text" placeholder="password" />
        </div>
        <button>Login</button>
      </form>
      <div className="extra-link">
        Join a fleet? <NavLink to="/signup">Register as a Captain</NavLink>
      </div>
      <button className="bottom-btn-d">
        <NavLink to="/signup">Sign In as User</NavLink>
      </button>
    </>
  );
};

export default DriverLogin;
