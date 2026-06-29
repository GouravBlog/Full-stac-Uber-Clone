const driver = require("../models/driver.model.js");
const { driverSignupService } = require("../services/driver.service.js");

const driverSignupController = async (req, res) => {
    try {
        const { fullname, email, password, vehicle } = req.body;

        const driverAlreadyEmail = await driver.findOne({ email: email });

        if (driverAlreadyEmail) {
            return res.status(200).send({ message: 'Driver already exist' })
        }

        let hashPassword = await driver.passwordHash(password);

        let Driver = await driverSignupService({ firstname: fullname.firstname, lastname: fullname.lastname, email, password: hashPassword, color: vehicle.color, plate: vehicle.plate, capacity: vehicle.capacity, vehicleType: vehicle.vehicleType });

        res.status(201).send({ massage: "Driver Signup Succesfully", Driver });

    } catch (error) {
        console.log(error)
        res.status(500).send({ message: "Driver signup error", error })
    }
}

module.exports = { driverSignupController }