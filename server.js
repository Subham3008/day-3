const express = require('express')

const app = express()

app.use(express.json())
const posts = []

app.post('/posts', (req, res) => {
  console.log(req.body)
  posts.push(req.body)
  res.send("Post Created")
})

app.get('/posts', (req, res) => {
  res.send(posts)
})

app.listen(3000, () => {
  console.log('Server is running 3000 port')
})