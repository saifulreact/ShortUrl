const login=(req,res)=>{
    const{email,pass}=req.body;
    res.status(200).send({success:"Login successful man"})
}
module.exports=login;