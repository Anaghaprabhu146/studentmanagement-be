const mongoose =require('mongoose')

mongoose.connect(process.env.connectionString).then((res)=>{
    console.log("connected to mongodb")
}).catch((res)=>{
    console.log("connection db is failed")
})