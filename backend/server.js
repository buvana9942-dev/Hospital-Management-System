const express = require("express");
const cors = require("cors");

const patientRoutes = require("./routes/patientRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/patients", patientRoutes);

app.listen(9000, ()=>{
    console.log("Server Running on Port 3000");
});