import { DataSource } from "typeorm";
import { User } from "../models/user_model";
import awsCaBundle from "aws-ssl-profiles";

import "reflect-metadata";
import { RegisteredUser } from "../models/Users";
import { Cookbook } from "../models/CookBook";
import { Recipe } from "../models/Recipe";
import { RecipeToCookbook } from "../models/RecipeToCookbook";

const dotenv = require("dotenv");
dotenv.config();

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: 3306,
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubDB",
  synchronize: false,
  logging: false,
  entities: [RegisteredUser,Cookbook,Recipe,RecipeToCookbook],
  migrations: [],
  subscribers: [],
});


//export const MysqlDataSource = new DataSource({
//   type: "mysql",
//   host: process.env.AWS_RDS_LINK,
//   port: Number(process.env.AWS_RDS_PORT),
//   ssl: awsCaBundle,
//   username: process.env.AWS_RDS_USER,
//   password: process.env.AWS_RDS_PASS,
//   entities: [User],
// });


//this is asynchronous... It takes a while to initialize
AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
  })
  .catch((err) => {
    console.log("Error during Data Source initialization", err);
  });

// TODO: Possibly need to export after initialization
export {AppDataSource};
