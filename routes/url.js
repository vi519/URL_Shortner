const express = require('express')
const {handleExecutionShortURL,handleURLRedirection, handleAnalytics,handleHTMLRender}=require('../controllers/url')
const router=express.Router()

router.post("/",handleExecutionShortURL)
router.get("/test",handleHTMLRender)
router.get("/:shortId", handleURLRedirection)
router.get("/analytic/:shortId",handleAnalytics)

module.exports=router;