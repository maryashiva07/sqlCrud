const e = require("express");
const express = require("express");
const mySql = require("mysql2");

const app = express();

app.use(express.json());

const db = mySql.createConnection({
     host:"localhost",
     user:"root",
     password:"code@07",
     database:"myapp"
});

db.connect((err)=>{
      if(err){
         console.log("database connection is failed : ", err);
      }

      console.log("SQL database is connected!");
});

app.get("/", (req, res)=>{
    res.send("Bus booking server is running!");
});

const port = 4500;

app.listen(port, ()=>{
     console.log("Server is running on Port : ", port);
})