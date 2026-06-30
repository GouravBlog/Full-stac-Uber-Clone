import { Routes, Route } from "react-router-dom";
import Start from "./Pages/Start";
import UserSignup from "./Pages/UserSignup";
import UserLogin from "./Pages/UserLogin";
import DriverSignup from "./Pages/DriverSignup";
import DriverLogin from "./Pages/DriverLogin";
import Home from "./Pages/Home";
import DriverRiding from "./Pages/DriverRiding";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/driver-signup" element={<DriverSignup />} />
        <Route path="/driver-login" element={<DriverLogin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/driver-riding" element={<DriverRiding />} />
      </Routes>
    </>
  );
}

export default App;
