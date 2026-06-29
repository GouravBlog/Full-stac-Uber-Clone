import { useState } from "react";
import Topbar from "../Components/Topbar";
import { NavLink } from "react-router-dom";
import "./userSignup.css";

const UserSignup = () => {
  const [user, setUser] = useState({
    fullname: {
      firstname: "",
      lastname: "",
    },
    email: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    if (name === "firstname" || name === "lastname") {
      setUser({
        ...user,
        fullname: {
          ...user.fullname,
          [name]: value,
        },
      });
    } else {
      setUser({
        ...user,
        [name]: value,
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let data = await fetch("http://localhost:5000/api/v1/signup", {
        method: "POST",
        body: JSON.stringify(user),
        headers: {
          "Content-Type": "application/json",
        },
      });
      data = await data.json();
      console.log(user);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <Topbar />
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label htmlFor="">What's your name</label>
          <div className="inp-div">
            <input
              type="text"
              placeholder="First Name"
              name="firstname"
              value={user.fullname.firstname}
              onChange={handleChange}
            />
            <input
              type="text"
              placeholder="Last Name"
              name="lastname"
              value={user.fullname.lastname}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-control">
          <label htmlFor="">What's your email</label>
          <input
            type="text"
            placeholder="email@example.com"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-control">
          <label htmlFor="">Enter Password</label>
          <input
            type="text"
            placeholder="password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Create Account</button>
      </form>
      <div className="extra-link">
        Already have a account? <NavLink to="/login">Login here</NavLink>
      </div>
      <div className="bottom-link">
        This site is protected by reCAPTCHA and the
        <NavLink>Google Privacy Policy</NavLink> and
        <NavLink>Terms of Service apply.</NavLink>
      </div>
    </>
  );
};

export default UserSignup;
