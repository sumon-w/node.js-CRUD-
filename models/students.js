const mongoose = require("mongoose");
// require = to join mongoDB and node.js and call library

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    major: String
});
//schema = declare data type in MongoDB

module.exports = mongoose.model("Student", studentSchema);
// to use MongoDB syntax by exporting