import "./DriverRiding.css";
import { useState } from "react";

const DriverRiding = () => {
  const [show, setShow] = useState(false);

  function showFunction() {
    setShow(true);
  }

  return (
    <div className="driver-ride-container">
      <div className="driver-ride-top">
        <img src="./Uber-Image.jpg" alt="uber-map" />
      </div>
      <div className="driver-ride-bottom">
        <span>4 KM away</span>
        <button onClick={showFunction}>Complete Ride</button>
      </div>
      {show && (
        <div className="driver-ride-hide">
          <h2>Finish This Ride</h2>
          <div className="ride-dis">
            <img src="./girl.jpg" alt="" />
            <span>2.2 KM</span>
          </div>
          <div className="driver-ride-from">
            <i class="fa-solid fa-user"></i>562/11-A
          </div>
          <div className="driver-ride-to">
            <i class="fa-solid fa-location-dot"></i>562/11-A
          </div>
          <div className="driver-ride-cash">
            <div>
              <i
                className="fa-solid fa-indian-rupee-sign "
                style={{ paddingLeft: "30px" }}
              ></i>
            </div>
            <i class="fa-solid fa-money-bills"></i>Cash
          </div>
          <button>Finish Ride</button>
        </div>
      )}
    </div>
  );
};

export default DriverRiding;
