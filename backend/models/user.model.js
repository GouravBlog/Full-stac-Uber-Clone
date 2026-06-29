const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: true,
            min: [3, "first name 3 characters must be required"]
        },
        lastname: {
            type: String,
            min: [3, "last name 3 characters must be required"]

        }
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    socketId: {
        type: String
    }

}, { timestamps: true });

userSchema.methods.genrateAuthToken = function () {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, { expiresIn: "24h" });
    return token;
}

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}


userSchema.statics.passwordHash = async function (password) {
    return await bcrypt.hash(password, 10);
}

const user = mongoose.model("user", userSchema);

module.exports = user