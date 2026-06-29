import { useState } from "react";
import Topbar from "../Components/Topbar";
import { NavLink, useNavigate } from "react-router-dom";
import "./userLogin.css";

const UserLogin = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  function handleChange(event) {
    setUser({ ...user, [event.target.name]: event.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let data = await fetch("http://localhost:5000/api/v1/login", {
        method: "POST",
        body: JSON.stringify(user),
        headers: {
          "Content-Type": "application/json",
        },
      });
      data = await data.json();
      localStorage.setItem("user", JSON.stringify(data));
      console.log(data);
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <Topbar />
      <form onSubmit={handleSubmit}>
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
        <button onSubmit={handleSubmit}>Login</button>
      </form>
      <div className="extra-link">
        New here? <NavLink to="/signup">Create New Account</NavLink>
      </div>
      <button className="bottom-btn">
        <NavLink to="/driver-signup">Sign In as Driver</NavLink>
      </button>
    </>
  );
};

export default UserLogin;
