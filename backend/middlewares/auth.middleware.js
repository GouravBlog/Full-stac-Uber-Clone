const jwt = require("jsonwebtoken");
const user = require("../models/user.model.js");

async function authentication(req, res, next) {
    try {
        let token = req.cookies.token || req.headers.authorization?.split(" ")[1];
        console.log("token", token)
        if (!token) {
            return res.status(400).send({ message: "Unauthorized access" });
        }

        try {
            let decode = jwt.verify(token, process.env.JWT_SECRET);
            let User = await user.findById(decode._id);
            req.user = User;
            next();
        } catch (error) {
            console.log(error);
        }

    } catch (error) {
        console.log(error);
    }
}

module.exports = { authentication }