const register = require("../models/Register");
const products = require("../Routes/productsroute");
const jwt = require("jsonwebtoken");


const isloggedin = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }
    try {
        const decode = jwt.verify(token, process.env.skey);
        req.register = decode;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
}

module.exports = isloggedin;