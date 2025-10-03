const mongoose= require('mongoose')
mongoose.set("strictQuery",true)
async function handleDBConnection(url){
    return mongoose.connect(url)
} 

module.exports={handleDBConnection}