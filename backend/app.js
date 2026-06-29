require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const { dbConnection } = require("./db/dbConfig.js");
const userRoutes = require("./routes/user.routes.js");
const driverRoutes = require("./routes/driver.routes.js")
const cookieParser = require("cookie-parser");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/v1/", userRoutes);
app.use("/api/v1/driver", driverRoutes);

app.get("/", (req, res) => {
    res.send("Hello ")
})

dbConnection();
module.exports = app