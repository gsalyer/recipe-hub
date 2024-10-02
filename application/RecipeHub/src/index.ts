//Main driver or entry point for our node/express server.
import express, {Express, Request, Response} from "express";
import path from 'path';
const handlebars = require('express-handlebars'); //Typescript format import
                                                  //does not work for handlebars

// TODO: Convert basic port setup to .dotenv instead of static
const port = 3000;

console.log(__dirname)
const app : Express = express();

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
app.use(express.static(path.join(__dirname, '../public')));




app.get('/', (req : Request, res : Response) => {
  //render about page
  res.render('about',{title: 'About Me'});
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
