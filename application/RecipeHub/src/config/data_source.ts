import { Bookmark } from "@entities/bookmark_entity";
import { Challenge } from "@entities/challenge_entity";
import { Cookbook } from "@entities/cookbook_entity";
import { Ingredient } from "@entities/ingredient_entity";
import { Instruction } from "@entities/instruction_entity";
import { Notification } from "@entities/notification_entity";
import { Nutrition } from "@entities/nutrition_entity";
import { Recipe } from "@entities/recipe_entity";
import { RecipeToCookbook } from "@entities/recipetocookbook_entity";
import { RecipeToTag } from "@entities/recipetotag_entity";
import { Review } from "@entities/review_entity";
import { Session } from "@entities/session_entity";
import { Tag } from "@entities/tag_entity";
import { User } from "@entities/user_entity";
import { UserToCookbook } from "@entities/usertocookbook_entity";
import { configDotenv } from "dotenv";
import { DataSource } from "typeorm";


configDotenv({override: true});

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.HOST,
  port: Number(process.env.PORT),
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: "recipeHubdb",
  synchronize: false,
  logging: false,
  entities: [
    User,
    Cookbook,
    Recipe,
    RecipeToCookbook,
    Review,
    Ingredient,
    Instruction,
    Tag,
    Challenge,
    Nutrition,
    Notification,
    RecipeToTag,
    Bookmark,
    UserToCookbook,
    Session,
  ],
  migrations: [],
  subscribers: [],
});

AppDataSource.initialize().catch((err) => {
  console.error("Error during Data Source initialization", err);
});
