require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/new', (req,res) => {
  console.log("new")
})

app.get('/twitter',(req, res) =>{
    
    res.send('fatika')
})
app.get('/login', (req,res)=>{
    res.send('<h1>plea login at here</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
