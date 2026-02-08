const express = require ("express")
const app = express()

app.listen(3000, ()=>{
    console.log("server is running on port 3000");
})

const notes=[];


app.use(express.json());


app.post("/notes",(req,res)=>{
    console.log(req.body);
    notes.push(req.body);
    res.send("note created");
})

app.get("/notes",(req,res)=>{
    res.send(notes);
})
    