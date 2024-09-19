//Main driver or entry point for our node/express server.
const express = require('express')
const path = require('path')
const app = express()
const handlebars = require('express-handlebars');
const port = 3000

console.log(__dirname)




app.engine('hbs', handlebars.engine({
  layoutsDir: path.join(__dirname,"views/layout"),
  partialsDir: path.join(__dirname, 'views/partials'),
  extname: '.hbs',
  defaultLayout: 'layout',
})
);


app.set('view engine', 'hbs');
app.set('views', './views');

app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '/public')));




app.get('/', (req, res) => {
  //render about page
  res.render('about',{title: 'About Me'});
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
