const { message } = require('statuses')
const students=require('./students.js')
const express=require('express')
const app=express()
const port=3000
let logger=(req,res,next)=>{
    console.log(req.method,req.url,Date.now())
    next();
}
app.use(logger)
app.use(express.json())
app.get('/',(req,res)=>{
    res.send("Yarum etti pakathinga this is shubha's code")
})
app.get('/students',(req,res)=>{
    res.json(students)
})
app.get('/students/:id',(req,res)=>{
   
    let i=req.params.id
     if(i>=nextId)
    {
        res.status(404).json({message:"Student not found"})
    }
    res.json(students[i-1])
})
let nextId=3;
app.post('/students',(req,res)=>{
    const{name,branch}=req.body
    if(!(name || branch))
    {
       return res.status(400).json({message:"Name and branch are required"})
    }
    const newstudent={
        id:nextId++,name,branch
    }
    students.push(newstudent)
    res.status(201).json({message:`New student added with the id ${nextId}`})

})
app.listen(port,()=>{
    console.log(`Server started successfully on ${port}`)
})





