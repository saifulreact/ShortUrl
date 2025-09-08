const mongoose=require("mongoose")
const schema=mongoose.Schema;

const dbconnect=()=>{
    mongoose.connect('mongodb+srv://SeptemberNine:fPD6YiGlLkszL0yb@cluster0.gqdqxhw.mongodb.net/SeptemberNine?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected!'));

}
module.exports=dbconnect();