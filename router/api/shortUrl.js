const express=require("express");
const shorturl = require("../../Contro/shorturl/shorturl");
const shortUrlapi=express.Router();

shortUrlapi.post("/shorturl",shorturl)

module.exports=shortUrlapi;