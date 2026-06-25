const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req,res)=>{
    db.query(
        "SELECT * FROM patients",
        (err,result)=>{
            if(err) throw err;
            res.json(result);
        }
    );
});

router.post("/", (req,res)=>{

    const {name,age,disease} = req.body;

    db.query(
        "INSERT INTO patients(name,age,disease) VALUES(?,?,?)",
        [name,age,disease],
        (err,result)=>{
            if(err) throw err;

            res.json({
                message:"Patient Added"
            });
        }
    );
});

module.exports = router;