const express=require("express");
const shortUrlapi = require("./shortUrl");
const authRoute = require("./auth");
const apiRoute=express.Router();

apiRoute.use('/auth',authRoute)
apiRoute.use("/generate",shortUrlapi)

module.exports=apiRoute;