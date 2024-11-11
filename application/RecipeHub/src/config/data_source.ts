import { Cookbook } from "@entities/cookbook_entity";
import { Recipe } from "@entities/recipe_entity";
import { Review } from "@entities/review_entity";
import { Session } from "@entities/session_entity";
import { User } from "@entities/user_entity";
import { config } from "dotenv";
import { DataSource } from "typeorm";

config({ override: true });

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: Number(process.env.PORT),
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
