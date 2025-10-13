const nanoid = require('shortid');
const URL=require("../models/url")


async function handleExecutionShortURL(req,res){
    const body=req.body
    
    if(!body.url){
        return res.status(400).json({msg:"require url"})
    }
    console.log(body)
    const shortID=nanoid(8) 

    await URL.create({
        shortId:shortID,
        redirectURL:body.url,
        visitHistory:[]
    })
 return res.render("home",{
        id:shortID
    })
    //return  res.status(200).json({msg:`short id is ${shortID}`})

}

async function handleURLRedirection(req,res){
    const shortId= req.params.shortId
    console.log("shortId",shortId)
   const entry= await URL.findOneAndUpdate({
        shortId},{$push: {visitHistory:{timestamp:Date.now()}}})

        console.log("entry",entry)
         if (!entry) {
            return res.status(404).json({
                error: "Short URL not found"
            });
        }
        res.redirect(entry.redirectURL)
}


async function handleAnalytics(req,res){
    const shortId=req.params.shortId
    const result=await URL.findOne({shortId})
    return res.json({totalClicks:result.visitHistory.length,analytic:result.visitHistory})

}

async function handleHTMLRender(req,res){
    const allUrls=await URL.find({})
    return res.render("home",{
        urls:allUrls
    })

}


module.exports={handleExecutionShortURL,handleURLRedirection,handleAnalytics,handleHTMLRender}