import { Cookbook } from "@entities/cookbook_entity";
import { Recipe } from "@entities/recipe_entity";
import { Review } from "@entities/review_entity";
import { RegisteredUser } from "@entities/user_entity";
import "reflect-metadata";
import { DataSource } from "typeorm";

const fallBackPort = -1;

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: +(process.env.PORT ?? fallBackPort),
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubdb",
  synchronize: false,
  logging: false,
  entities: [RegisteredUser, Cookbook, Recipe, Review],
  migrations: [],
  subscribers: [],
});

AppDataSource.initialize().catch((err) => {
  console.error("Error during Data Source initialization", err);
});
