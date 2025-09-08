const registration=(req,res)=>{
    const{name,email,pass}=req.body;
    res.status(200).send({success: " Registation is successful "})
}
module.exports=registration;