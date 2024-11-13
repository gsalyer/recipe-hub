import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { RegisteredUser } from "./user_entity";
import { RecipeToCookbook } from "./recipetocookbook_entity";
import { Review } from "./review_entity";
import { BookmarkRecipes } from "./bookmark_entity";
import { RecipeTags } from "./recipetags_entity";
import { Instructions } from "./instructions_entity";
import { Ingredients } from "./ingredients_entity";

//enum for difficulty level
enum difficultyRatings{
  Beginner = 'beginner',
  Intermediate = 'intermediate',
  Expert = 'expert'
}

@Entity({ name: "Recipe" })
export class Recipe {
  @PrimaryGeneratedColumn({ name: "recipe_ID" })
  recipeID: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  name: string;


  @Column({
    type: "enum",
    enum: difficultyRatings,
    name: "difficulty_rating",
  })
  difficultyRating: string;

  @Column({
    type: "double", 
    name: "star_rating"
  })
  starRating: number;

  @Column({
    type: "date",
  })
  date: Date;

  @Column({
    type: "varchar",
    length: 225,
  })
  thumbnail: string;

  @ManyToOne(() => RegisteredUser, (user) => user.recipe)
  @JoinColumn({ name: "fk_user" })
  user: RegisteredUser;

  @OneToMany(
    () => RecipeToCookbook,
    (recipeAssociative) => recipeAssociative.recipe
  )
  recipeAssociative: RecipeToCookbook;

  @OneToMany(() => Review, (review) => review.recipe)
  review: Review;

  @OneToMany(() => BookmarkRecipes, (bookmark) => bookmark.recipe)
  bookmark: BookmarkRecipes;

  @OneToMany(() => RecipeTags, (recipeTags) => recipeTags.recipe)
  recipeTags: RecipeTags;

  @OneToMany(() => Instructions, (instructions) => instructions.recipe)
  instructions: Instructions;

  @OneToMany(() => Ingredients, (ingredients) => ingredients.recipe)
  ingredients: Ingredients;
}
