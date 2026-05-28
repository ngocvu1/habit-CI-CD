const express = require("express");
const app = express();
const port = 8000;

const user = [
    { name: "An", age: 20 },
    { name: "B", age: 18 }
]   

app.get("/",(req,res)=>{
    
     res.json("hello word");
})
app.get("/user",(req,res)=>{

    res.json(user);
})

app.listen(port,()=>{ 
    console.log(`dang chay o http://localhost:${port}`);
})