const express = require("express")

const app = express()

app.get("/transactions/:id",(req,res)=>{
res.json({
transactionId:req.params.id,
status:"SUCCESS",
amount:120.5
})
})

app.listen(8080,()=>{
console.log("API Gateway running")
})
