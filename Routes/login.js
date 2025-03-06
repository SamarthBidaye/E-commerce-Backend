const register = require("../models/Register");
const cookieParser = require("cookie-parser");
const cookie = require("cookie-parser");
const jwt = require('jsonwebtoken');
const express = require('express');
const bcrypt = require("bcrypt");
const router = express.Router();

router.post("/login", async(req, res) => {
    try {
        const { email, password } = req.body;
        // check if user exists
        const user = await register.findOne({ email });
        if (!user) return res.status(400).json("Invalid Email or Password");

        //check password
        const isverify = await bcrypt.compare(password, user.password);
        if (!isverify) return res.status(400).json("Invalid Email or Password");

        const token = jwt.sign({ email: user.email, id: user._id }, process.env.skey);
        res.cookie("token", token);
        res.status(200).json({
            message: 'Login Successful',
            redirect: '/products'
        });
    } catch (error) {
        res.status(400).json({ "Login Failed": error })
    }
})
module.exports = router;