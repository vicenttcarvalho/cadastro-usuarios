import express from 'express'

const app = express()
app.use(express.json())

const users = []

app.post('/usuarios', (req , res) => {
  console.log(req.body)

  users.push(req.body)
  
  res.send('POST OK')
})

app.get('/usuarios', (req, res) => {
    res.json(users)
}) 


app.listen(3000)