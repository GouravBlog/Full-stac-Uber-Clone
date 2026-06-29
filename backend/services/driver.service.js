const driver = require("../models/driver.model");


const driverSignupService = async ({ firstname, lastname, email, password, color, plate, capacity, vehicleType }) => {
    try {

        if (!firstname || !email || !password || !color || !plate || !capacity || !vehicleType) {
            throw new Error("all fileds required");
        }
        let Driver = new user({
            fullname: {
                firstname, lastname
            }, email, password,
            vehicle: {
                color, plate, capacity, vehicleType
            }
        });

        Driver = await driver.save();
        return Driver
    } catch (error) {
        console.log(error)
    }
}


module.exports = { driverSignupService }