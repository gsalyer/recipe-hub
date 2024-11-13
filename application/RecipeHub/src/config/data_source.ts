import { DataSource } from "typeorm";

import "reflect-metadata";
import { RegisteredUser } from "@entities/user_entity";
import { Cookbook } from "@entities/cookbook_entity";
import { Recipe } from "@entities/recipe_entity";
import { RecipeToCookbook } from "@entities/recipetocookbook_entity";
import { Review } from "@entities/review_entity";
import { Ingredients } from "@entities/ingredients_entity";
import { Instructions } from "@entities/instructions_entity";
import { Tags } from "@entities/tags_entity";
import { Challenges } from "@entities/challenges_entity";
import { NutritionFacts } from "@entities/nutrition_entity";
import { Notifications } from "@entities/notifications_entity";
import { RecipeTags } from "@entities/recipetags_entity";
import { BookmarkRecipes } from "@entities/bookmark_entity";
import { UserToCookbook } from "@entities/usertocookbook_entity";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: 3306,
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubdb",
  synchronize: false,
  logging: false,
  entities: [RegisteredUser, Cookbook, Recipe, RecipeToCookbook, Review, Ingredients, Instructions, Tags, Challenges, NutritionFacts, Notifications, RecipeTags, BookmarkRecipes, UserToCookbook],
  migrations: [],
  subscribers: [],
});

AppDataSource.initialize().catch((err) => {
  console.error("Error during Data Source initialization", err);
});
