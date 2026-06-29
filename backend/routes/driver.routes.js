const express = require("express");
const { driverSignupController } = require("../controller/driver.controller");

const router = express.Router();

router.route("/driver-signup").post(driverSignupController);

module.exports = router;