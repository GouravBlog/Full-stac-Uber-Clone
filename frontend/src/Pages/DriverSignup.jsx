import React from "react";
import Topbar from "../Components/Topbar";
import { NavLink } from "react-router-dom";
import "./DriverSignup.css";

const DriverSignup = () => {
  return (
    <>
      <h1>
        Uber <i class="fa-solid fa-arrow-right"></i>{" "}
      </h1>
      <form>
        <div className="form-control">
          <label htmlFor="">What's our Driver's name</label>
          <div className="inp-div">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
          </div>
        </div>
        <div className="form-control">
          <label htmlFor="">What's our Driver's email</label>
          <input type="text" placeholder="email@example.com" />
        </div>
        <div className="form-control">
          <label htmlFor="">Enter Password</label>
          <input type="text" placeholder="password" />
        </div>
        <div className="form-control">
          <label htmlFor="">Vehicle Information</label>
          <div className="inp-div-1">
            <input type="text" placeholder="Vehicle Color" />
            <input type="text" placeholder="Vehicle Plate" />
          </div>
          <div className="inp-div-2">
            <input type="text" placeholder="Vehicle Capacity" />
            <select>
              <option value="">Select Vehicle Type</option>
              <option value="">Car</option>
              <option value="">Auto</option>
              <option value="">Bike</option>
            </select>
          </div>
        </div>
        <button>Create Driver Account</button>
      </form>
      <div className="extra-link">
        Already have a account? <NavLink to="/driver-login">Login here</NavLink>
      </div>
      <div className="bottom-link">
        This site is protected by reCAPTCHA and the
        <NavLink>Google Privacy Policy</NavLink> and
        <NavLink>Terms of Service apply.</NavLink>
      </div>
    </>
  );
};

export default DriverSignup;
