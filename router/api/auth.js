const express=require("express");
const registration = require("../../Contro/auth/Registration");
const login = require("../../Contro/auth/login");
const authRoute=express.Router();
 

authRoute.post("/Registration",registration)
authRoute.post("/Login",login)

module.exports=authRoute;