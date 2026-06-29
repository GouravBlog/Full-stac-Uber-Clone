const user = require("../models/user.model.js");


const userSignupService = async ({ firstname, lastname, email, password }) => {
    try {

        if (!firstname || !email || !password) {
            throw new Error("all fileds required");
        }
        let User = new user({
            fullname: {
                firstname, lastname
            }, email, password
        });

        User = await User.save();
        return User
    } catch (error) {
        console.log(error)
    }
}


module.exports = { userSignupService }