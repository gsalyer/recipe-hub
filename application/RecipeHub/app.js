//Main driver or entry point for our node/express server.
const express = require('express')
const app = express()
const port = 3000

console.log(__dirname)

app.get('/', (req, res) => {
  //render about page
  res.send("Hello World!")
  //res.render('about.html');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
