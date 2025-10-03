const express = require('express')
const {handleExecutionShortURL,handleURLRedirection}=require('../controllers/url')
const router=express.Router()

router.post("/",handleExecutionShortURL)

router.get("/:shortId", handleURLRedirection)


module.exports=router;