//Main driver or entry point for our node/express server.
import express, { Express, Request, Response } from "express";
import path from "path";
// import MySQLStore from 'express-mysql-session';
import session from "express-session";
import fs from "fs";
import ltx from "ltx";
import handlebar from "handlebars";
import { AppDataSource } from "./dataSource";

// Typescript import format does not work for the following
const handlebars = require("express-handlebars");

// TODO: Convert basic port setup to .dotenv instead of static
const port = 3000;

console.log(__dirname);

// Application obj setup
const app: Express = express();
// const sessionStorage = new MySQLStore({}, AppDataSource)

// Handbars application setup
app.engine(
  "hbs",
  handlebars.engine({
    layoutsDir: path.join(__dirname, "views/layout"),
    partialsDir: path.join(__dirname, "views/partials"),
    extname: ".hbs",
    defaultLayout: "layout",
    helpers: {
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
          console.error(error);
          const altPath = __dirname + "/public/images/image-not-found-icon.png";
          return new handlebar.SafeString(`<img src="${altPath}">`);
        }
      },
    },
  })
);

const appSession = session({
  secret: "tempsecret",
  // store: sessionStorage,
  resave: false,
  saveUninitialized: false,
  // cookie stores session information
  //   - on login we call req.session.save() => push information into the session
  //     which is stored in the browser memory
  //   - once saved then middleware can access session info to determine whether
  //     a user is logged
  cookie: {
    secure: false, //Eventually set to true for HTTPS connections
    maxAge: 1000 * 60 * 60 * 2, //2 hour sessions in milliseconds
  },
});
app.use(appSession);

app.set("view engine", "hbs");
app.set("views", "./views");

app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req: Request, res: Response) => {
  //render about page
  res.render("about", { title: "About Me" });
});
// Route for the registration page
app.get("/registration", (req, res) => {
  res.render("layout/registration", { title: "Registration Page" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port} 
  @ http://localhost:${port}`);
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
