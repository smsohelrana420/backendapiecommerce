const { default: mongoose } = require("mongoose")

let dbConnection=()=>{
   mongoose.connect(
     `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.zzdkzmq.mongodb.net/${process.env.DB_USERNAME}?appName=Cluster0`
   ).then(()=>{
    console.log("database connection successful");
    
   }).catch((err)=>{
    console.log(err.message || "database connection failed");
    
   });
    
}

module.exports=dbConnection