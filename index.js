const express = require("express");
const app = express();

//Read the data middleware
app.use(express.json()); // data parse
app.use(express.urlencoded({ extended: true }));

//env import
const dotenv = require("dotenv");
dotenv.config();

//cors
const cors = require("cors");
app.use(cors()); // require for deploying

//Establish Mongodb Connection
const connect = require("./database/db_connect");
connect();

//cookie parser
const cookie = require("cookie-parser");
app.use(cookie());

//Importing the Register Route
const register = require("./Routes/register");
app.use('/', register);

//Importing the Login Route
const login = require("./Routes/login");
app.use('/', login);

// Get Products Data
const proroute = require("./Routes/productsroute");
const cookieParser = require("cookie-parser");
app.use('/', proroute)

//Create Or Run a server
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server Running...`)
})