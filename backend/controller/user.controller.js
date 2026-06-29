const { userSignupService } = require("../services/user.service.js");
const user = require("../models/user.model.js");

const userSignupController = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        console.log("req.body", req.body);

        const alreadyEmail = await user.findOne({ email: email });

        if (alreadyEmail) {
            return res.status(200).send({ message: 'User already exist' })
        }

        let hashPassword = await user.passwordHash(password);

        let user = await userSignupService({ firstname: fullname.firstname, lastname: fullname.lastname, email, password: hashPassword });


        res.status(201).send({ user, massage: "User Signup Succesfully" });

    } catch (error) {
        console.log(error)
        res.status(500).send({ message: "user signup error", error })
    }
}

const userLoginController = async (req, res) => {
    try {
        let { email, password } = req.body;

        let userExist = await user.findOne({ email: email }).select("+password");

        if (!userExist) {
            return res.status(404).send({ message: "user not exist this email id" });
        }

        let matchPassword = await userExist.comparePassword(password);

        if (!matchPassword) {
            return res.status(400).send({ message: "Invalid Credentials" });
        }

        let token = await userExist.genrateAuthToken();

        res.cookie("token", token)

        res.status(200).send({ message: "User Login Succesfully", user: userExist, token });

    } catch (error) {
        console.log(error)
        res.status(500).send({ message: "user Login error", error })
    }
}

const getuserProfile = async (req, res) => {
    res.status(200).json(req.user);
}


const userLogout = async (req, res) => {
    res.clearCookie("token");
    res.status(200).send({ message: "user Logout Succesfully" });
}

module.exports = { userSignupController, userLoginController, getuserProfile, userLogout };