const express = require('express')
const app = express()
const port = 5000

app.get('/', (req,res)=>{
    res.send("My First ever server!!!")
})

app.get('/data',(req,res)=>{
    res.send("Wired Data is coming sooooooon!! mu ha ha ha ha!!!")
})

app.listen(port,()=>{
    console.log(`My server is running in port: ${port}`)
})