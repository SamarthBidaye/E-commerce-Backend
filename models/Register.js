const { default: mongoose, mongo } = require("mongoose")

const registerschema = mongoose.Schema({
    name: { type: String },
    userid: { type: String },
    email: { type: String },
    password: { type: String },
    contact: { type: Number }
})

const reg = mongoose.model('register', registerschema);
module.exports = reg;