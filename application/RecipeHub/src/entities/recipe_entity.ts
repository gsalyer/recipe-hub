import type { RecipeData } from "@interfaces/recipe_interface";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cookbook } from "./cookbook_entity";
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
export class Recipe extends BaseEntity implements RecipeData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "recipe_ID",
  })
  id: number;

  @Column({
    type: "varchar",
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

  @ManyToMany(() => Cookbook, (cookbook) => cookbook.recipes)
  cookbooks: Cookbook[];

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
