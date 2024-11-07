import { Cookbook } from "@entities/cookbook_entity";
import { Recipe } from "@entities/recipe_entity";
import { Review } from "@entities/review_entity";
import { Session } from "@entities/session_entity";
import { User } from "@entities/user_entity";
import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: +(process.env.PORT ?? -1),
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubdb",
  synchronize: false,
  logging: false,
  entities: [Session, User, Cookbook, Recipe, Review],
  migrations: [],
  subscribers: [],
});

AppDataSource.initialize().catch((err) => {
  console.error("Error during Data Source initialization", err);
});
