const express=require("express")
const app=express()
const urlRoute=require("./routes/url")
const path=require('path')
const {handleDBConnection}=require('./connection')
const PORT=9191
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.set("view engine", "ejs")
app.set('views',path.resolve("./views"))
handleDBConnection('mongodb://127.0.0.1:27017/Shorten_URL')

app.use('/url',urlRoute)
app.listen(PORT,(error)=>{if(error){console.log(`Server is not running ${PORT}`)}else{
console.log(`Server is running on port ${PORT}`)}
})