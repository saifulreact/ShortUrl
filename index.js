const express=require("express");
const Dbconnect = require("./Config/Dbconnect");
const router = require("./router");
const app=express();
const port=9000;
app.use(express.json())
app.use(router)
Dbconnect



app.listen(port,()=>{
    console.log(`Server is running ${port}`)
})