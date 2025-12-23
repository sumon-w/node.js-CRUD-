const express  = require("express");
// require means to call library
const mongoose = require("mongoose");
const Student = require("./models/students");
// models = to call local library

const app = express();
app.use(express.json()); // to write json data type  for declare

mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// method means postman part
//write route path behind method
//req = request (UI) and res = respond (backend)
//404 error found when route path is wrong


// await for mongoDB to get insertMany
//req.body = raw data
app.post("/add-many-students",  async (req,res) => {
    try {
        await Student.insertMany(req.body);
        res.send("Students inserted successfully");
    } catch (err)
    {
        res.status(500).send(err);
    }
});

// to display all students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.join(students);
    } catch (err)
    {
        res.status(500).json(err);
    }
});


app.get("/students/:id", async (req, res) =>
{
    try {
        const student = await Student.findById(req.params.id);
        res.join(student);
    } catch (err){
        res.status(500).json(err);
    }
});
// for update = put  and patch
app.put("/students/:id", async (req, res) => 
{
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "Student updated successfully"});
    } catch (err){
        res.status(500).json(err);
    }
});

app.delete("/students/:id", async (req, res) => 
{
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student Deleted successfully"});
    } catch (err){
        res.status(500).json(err);
    }
});

// to display user using res 
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//listen = to identify port number