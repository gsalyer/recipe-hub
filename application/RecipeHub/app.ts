import { AppDataSource } from "@config/data_source";
import { Session } from "@entities/session_entity";
import { router as indexRouter } from "@routes/index_route";
import { router as recipeRouter } from "@routes/recipe_route";
import { router as userRouter } from "@routes/user_route";
import { router as cookbookRouter } from "@routes/cookbook_route";
import { createDynamicSVG } from "@utils/handlebars_helper";
import { HttpError } from "@utils/http_error";
import { TypeormStore } from "connect-typeorm";
import { configDotenv } from "dotenv";
import express, {
  static as expressStatic,
  json,
  urlencoded,
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { engine } from "express-handlebars";
import session from "express-session";
import { constants as HTTP_CONST } from "http2";
import path from "path";
import "reflect-metadata";
import { configDotenv } from "dotenv";
import { addUserToLocals } from "@middleware/username";

configDotenv();

configDotenv();

if (
  process.env.HOST === undefined ||
  process.env.USER === undefined ||
  process.env.PASSWORD === undefined ||
  process.env.PORT === undefined ||
  process.env.LOCAL_PORT === undefined ||
  process.env.SESSION_SECRET === undefined
) {
  console.error("Environment variables not set");
  process.exit(1);
}

const port: number = +process.env.LOCAL_PORT;
export const app: Express = express();

// Handbars setup
app.engine(
  "hbs",
  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  engine({
    layoutsDir: path.join(__dirname, "src/views/layouts"),
    partialsDir: path.join(__dirname, "src/views/partials"),
    extname: "hbs",
    defaultLayout: "layout",
    helpers: { createDynamicSVG },
  }),
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));

// Session setup
const sessionStore = new TypeormStore({
  cleanupLimit: 2,
  limitSubquery: false,
  ttl: 86400
});
const sessionRepository = AppDataSource.getRepository(Session);
app.use(
  session({
    secret: "temp", // process.env.SESSION_SECRET,
    store: sessionStore.connect(sessionRepository),
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(addUserToLocals);
app.use(expressStatic(path.join(__dirname, "/src/public")));
app.use(json());
app.use(urlencoded({ extended: false }));

app.use("/", indexRouter);
app.use("/user", userRouter);
app.use("/recipes", recipeRouter);
app.use("/cookbooks", cookbookRouter);
/**
 * Catch all route, if we get to here then the
 * resource requested could not be found.
 */
app.use((req: Request, res: Response, next: NextFunction) => {
  next(
    new HttpError(
      HTTP_CONST.HTTP_STATUS_NOT_FOUND,
      `The route ${req.method} : ${req.url} does not exist.`,
    ),
  );
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port} 
  -> http://localhost:${port}`);
});

// HTML Error rout
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.log(err);
  res.locals.error = err;
  res.status(
    err instanceof HttpError
      ? err.status
      : HTTP_CONST.HTTP_STATUS_INTERNAL_SERVER_ERROR,
  );
  //redirect here
  res.render("error", {css: ["styles.css"]});
});
