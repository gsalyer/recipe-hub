import { DataSource } from "typeorm";
import { User } from "../models/ex_user_model";
import awsCaBundle from "aws-ssl-profiles";

import "reflect-metadata";
import { RegisteredUser } from "../models/entities/Users";
import { Cookbook } from "../models/entities/CookBook";
import { Recipe } from "../models/entities/Recipe";
import { RecipeToCookbook } from "../models/entities/RecipeToCookbook";
import { dbTest } from "../tests/db_test";

const dotenv = require("dotenv");
dotenv.config();

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: 3306,
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubdb",
  synchronize: false,
  logging: false,
  entities: [RegisteredUser,Cookbook,Recipe,RecipeToCookbook],
  migrations: [],
  subscribers: [],
});


//this is asynchronous... It takes a while to initialize
AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
    dbTest();
    
  })
  .catch((err) => {
    console.log("Error during Data Source initialization", err);
  });

// TODO: Possibly need to export after initialization
export {AppDataSource};
