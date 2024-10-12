//Main driver or entry point for our node/express server.
import express, { Express, Request, Response } from 'express';
// import MySQLStore from 'express-mysql-session';
// requires js import otherwise the MySqlStore() argument wont take pool
import session from 'express-session';
import { AppDataSource } from './src/config/data_source';
import handlebar from 'handlebars';
import ltx from 'ltx'
import fs from 'fs'
import path from 'path';


// Typescript import format does not work for the following
const handlebars = require("express-handlebars");
const MySQLStore = require('express-mysql-session')(session) 

// TODO: Convert basic port setup to .dotenv instead of static
const port = process.env.AWS_RDS_PORT || 3000;
console.log(port);

// Application obj setup
const app: Express = express();
// const sessionStorage = new MySQLStore({}, AppDataSource );

// Handbars application setup
app.engine(
  "hbs",
  handlebars.engine({
    layoutsDir: path.join(__dirname, 'src/views/layouts'),
    partialsDir: path.join(__dirname, 'src/views/partials'),
    extname: ".hbs",
    defaultLayout: "layout",
    helpers : {
      // Helper to create dynamic SVGs in templates
      svg: (icon: string, options: { hash: string }) => {
        let path = __dirname + "/public/svg/" + icon + ".svg";

        try {
          let xmlContent = fs.readFileSync(path, "utf-8");

          const svg = ltx.parse(xmlContent);
          delete svg.attrs.xmlns;
          delete svg.attrs["xmlns:xlink"];
          Object.assign(svg.attrs, options.hash);
          return new handlebar.SafeString(svg.root().toString());
        } catch (error) {
          // Catches broken svg files & parse errors
          // console.error(error);
          const altPath = __dirname + "/public/images/image-not-found-icon.png";
          return new handlebar.SafeString(`<img src="${altPath}">`);
        }
      },
    }
  })
);


// const appSession  = session({
//   secret: 'tempsecret',
//   store: sessionStorage,
//   resave: false,
//   saveUninitialized: false,
//   // cookie stores session information
//   //   - on login we call req.session.save() => push information into the session
//   //     which is stored in the browser memory
//   //   - once saved then middleware can access session info to determine whether 
//   //     a user is logged 
//   cookie: {
//     secure: false, //Eventually set to true for HTTPS connections
//     maxAge: 1000 * 60 * 60 * 2, //2 hour sessions in milliseconds
//   }
// });
//app.use(appSession);

app.set("view engine", "hbs");
app.set("views", "./src/views");

app.use(express.static("./src/public"));

app.get("/", (req: Request, res: Response) => {
  //render about page
  res.render("about", { title: "About Me" });
});
// Route for the registration page
app.get('/registration', (req, res) => {
  res.render('registration', { title: 'Registration Page' });
});

// TESTING LOCALHOST CONNECTION AFTER REFACTOR
// import { UserModel } from './src/controllers/Users';
app.use(express.json());
app.use(express.urlencoded({extended : false}));
// app.post("/searchUser", async (req: Request, res: Response) => {
//   console.log(req.body.searchStr);
//   const results = await UserModel.search(req.body.searchStr);
//   res.send(results);
// });
// -------------------------------------------------

app.listen(port, () => {
  console.log(`Example app listening on port ${port} 
  @ http://localhost:${port}`);
  console.log(AppDataSource.isInitialized);
});

// HTML Error rout
app.use(
  (
    err: {
      [x: string]: number;
      message: any;
    },
    req: any,
    res: {
      [x: string]: any;
      locals: { message: any; error: any };
    },
    next: any
  ) => {
    res.locals.message = err.message;
    res.locals.error = err;
    console.log(err);
    res.status(err.status || 500);
    res.render("error");
  }
);

module.exports = app;
