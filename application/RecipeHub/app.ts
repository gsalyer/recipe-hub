//Main driver or entry point for our node/express server.
import express, { type Express, type Request, type Response } from "express";
// import MySQLStore from 'express-mysql-session';
// requires js import otherwise the MySqlStore() argument wont take pool
// import session from "express-session";

// Load environment variables
import { config } from "dotenv";

// import { AppDataSource } from "@config/data_source";
import handlebar from "handlebars";
import * as ltx from "ltx";
import fs from "fs";
import path from "path";
config({ override: true });

// Import routers
const userRouter = require("@routes/user_route");
const recipeRouter = require("@routes/recipe_route");

// Typescript import format does not work for the following
const handlebars = require("express-handlebars");
// const MySQLStore = require("express-mysql-session")(session);

const port = process.env.LOCAL_PORT;
// console.log(port);

// Application obj setup
const app: Express = express();
// const sessionStorage = new MySQLStore({}, AppDataSource );

// Handbars application setup
app.engine(
  "hbs",
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
  handlebars.engine({
    layoutsDir: path.join(__dirname, "src/views/layouts"),
    partialsDir: path.join(__dirname, "src/views/partials"),
    extname: ".hbs",
    defaultLayout: "layout",
    helpers: {
      // Helper to create dynamic SVGs in templates
      svg: (icon: string, options: { hash: string }) => {
        const svgfile = `${icon}.svg`;
        const svgpath = path.join(__dirname, `src/public/svg/${svgfile}`);
        try {
          const xmlContent = fs.readFileSync(svgpath, "utf-8");
          const svg = ltx.parse(xmlContent);
          delete svg.attrs.xmlns;
          delete svg.attrs["xmlns:xlink"];
          Object.assign(svg.attrs, options.hash);
          return new handlebar.SafeString(svg.root().toString());
        } catch (error) {
          // Catches broken svg files & parse errors
          console.error(error);
          const altPath = path.join(
            __dirname,
            "/public/images/image-not-found-icon.png",
          );
          return new handlebar.SafeString(`<img src="${altPath}">`);
        }
      },
    },
  }),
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
app.set("views", path.join(__dirname, "src/views"));

app.use(express.static(path.join(__dirname, "/src/public")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Home route
app.get("/", (req: Request, res: Response) => {
  res.render("home", { title: "Home Page", css: ["styles.css"] });
});

app.use("/user", userRouter);

// app.get("/", (req: Request, res: Response) => {
//   //render about page
//   res.render("about", { title: "About Me" });
// });

// app.use("/", recipeRouter);

app.get("/searchResults", (req: Request, res: Response) => {
  console.log("Rendering Search Page");
  res.render("searchResults", { title: "Search Results", css: ["styles.css"] });
});

app.get("/bookmarks", (req: Request, res: Response) => {
  console.log("Rendering bookmark Page");
  res.render("bookmarks", { title: "My Bookmarks", css: ["styles.css"] });
});

app.get("/createCookbook", (req: Request, res: Response) => {
  console.log("Rendering Create Cookbook Page...");
  res.render("createCookbook", { title: "Home", css: ["styles.css"] });
});

app.get("/createRecipe", (req: Request, res: Response) => {
  console.log("Rendering Create Recipe Page...");
  res.render("createRecipe", { title: "Create a Recipe", css: ["styles.css"] });
});

app.get("/cookbook", (req: Request, res: Response) => {
  console.log("Rendering Cookbook..");
  res.render("recipesInCookbook", { title: "Recipes", css: ["styles.css"] });
});

app.get("/recipe", (req: Request, res: Response) => {
  console.log("Rendering Recipe");
  res.render("recipe", { title: "Recipe", css: ["styles.css"] });
});

// Route for the registration page
app.get("/registration", (req: Request, res: Response) => {
  res.render("registration", { title: "Register", css: ["styles.css"] });
});
//Route for the login apage
app.get("/login", (req: Request, res: Response) => {
  res.render("login", { title: "Login", css: ["styles.css"] });
});

//Route for the terms and condition page
app.get("/terms", (req: Request, res: Response) => {
  console.log("Rendering Terms and Condition...");
  res.render("terms", { title: "Home Page", css: ["styles.css"] });
});

app.get("/about", (req: Request, res: Response) => {
  res.render("about", { title: "About", css: ["styles.css"] });
});

app.get("/mycookbooks", (req: Request, res: Response) => {
  res.render("mycookbooks", { title: "My Cookbooks", css: ["styles.css"] });
});

app.get("/error", (req: Request, res: Response) => {
  res.render("error", { title: "Error", css: ["styles.css"] });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port} 
  -> http://localhost:${port}`);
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
    next: any,
  ) => {
    res.locals.message = err.message;
    res.locals.error = err;
    console.log(err);
    res.status(err.status || 500);
    res.render("error");
  },
);

module.exports = app;
