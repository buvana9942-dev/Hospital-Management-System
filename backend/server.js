const express = require("express");
const cors = require("cors");

const patientRoutes = require("./routes/patientRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/patients", patientRoutes);
app.get("/", (req,res)=>{
   res.send("Hospital Management System Running");
});

app.listen(3000, ()=>{
    console.log("Server Running on Port 3000");
});