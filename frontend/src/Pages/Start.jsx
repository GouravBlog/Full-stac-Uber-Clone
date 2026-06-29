import "./start.css";
import { NavLink } from "react-router-dom";

const Start = () => {
  return (
    <>
      <div className="top">
        <h1>Uber</h1>
      </div>
      <div className="bottom">
        <h2>Get Started with Uber</h2>
        <button>
          <NavLink to="/signup">Continue</NavLink>
        </button>
      </div>
    </>
  );
};

export default Start;
