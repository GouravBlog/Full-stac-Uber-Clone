const express = require("express");
const { userSignupController, userLoginController, getuserProfile, userLogout } = require("../controller/user.controller.js");
const { authentication } = require("../middlewares/auth.middleware.js");
const router = express.Router();

router.route("/signup").post(userSignupController);
router.route("/login").post(userLoginController);
router.route("/profile").get(authentication, getuserProfile);
router.route("/logout").get(userLogout)

module.exports = router;