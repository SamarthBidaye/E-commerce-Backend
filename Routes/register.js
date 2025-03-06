const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const express = require("express");
const router = express.Router();
const regschema = require("../models/Register");
const reg = require("../models/Register");



router.post("/register", async(req, res) => {
    try {
        const { name, userid, email, password, contact } = req.body;
        const user = await regschema.findOne({ email });
        if (user) return res.status(400).json("User Already Exists")

        const saltrounds = 5;
        const hashed = await bcrypt.hash(password, saltrounds);

        const newuser = await regschema.create({
            name,
            userid,
            email,
            password: hashed,
            contact
        });
        res.status(201).json({ message: "User Registered Successfully. Please Login." });

    } catch (error) {
        res.status(500).json({ message: "Registration Failed", error: error.message });
    }


})

module.exports = router;