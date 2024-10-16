import { DataSource } from "typeorm";
import { User } from "../services/ex_user_model";
import awsCaBundle from "aws-ssl-profiles";

import "reflect-metadata";
import { RegisteredUser } from "../entities/user_entity";
import { Cookbook } from "../entities/cookbook_entity";
import { Recipe } from "../entities/recipe_entity";
import { RecipeToCookbook } from "../entities/RecipeToCookbook";
import { Review } from "../entities/review_entity"
import path from "path";

const dotenv = require("dotenv");
dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: 3306,
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubdb",
  synchronize: false,
  logging: false,
  entities: [RegisteredUser, Cookbook, Recipe, RecipeToCookbook, Review],
  migrations: [],
  subscribers: [],
});

AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
  })
  .catch((err) => {
    console.log("Error during Data Source initialization", err);
  });