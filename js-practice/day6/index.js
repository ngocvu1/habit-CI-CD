const express = require("express");
const app = express();
const port = 3000;

app.get("/",(req,res)=>{
    
     res.json("hello word");
})

app.listen(port,()=>{ 
    console.log(`dang chay o http://localhost:${port}`);
})