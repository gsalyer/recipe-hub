import type { RecipeData } from "@interfaces/recipe_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Bookmark } from "./bookmark_entity";
import { Ingredient } from "./ingredient_entity";
import { Instruction } from "./instruction_entity";
import { RecipeToCookbook } from "./recipetocookbook_entity";
import { RecipeToTag } from "./recipetotag_entity";
import { Review } from "./review_entity";
import { User } from "./user_entity";

//enum for difficulty level
enum difficultyRatings {
  Beginner = "beginner",
  Intermediate = "intermediate",
  Expert = "expert",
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
    name: "star_rating",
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

  @ManyToOne(() => User, (user) => user.recipes)
  @JoinColumn({ name: "fk_user" })
  user: User;

  @OneToMany(() => Review, (review) => review.recipe)
  reviews: Review[];

  @OneToMany(() => Bookmark, (bookmark) => bookmark.recipe)
  bookmarks: Bookmark[];

  @OneToMany(
    () => RecipeToCookbook,
    (recipeToCookbook) => recipeToCookbook.recipe,
  )
  recipeToCookbooks: RecipeToCookbook[];

  @OneToMany(() => RecipeToTag, (recipeToTag) => recipeToTag.recipe)
  recipeToTags: RecipeToTag[];

  @OneToMany(() => Instruction, (instructions) => instructions.recipe)
  instructions: Instruction[];

  @OneToMany(() => Ingredient, (ingredients) => ingredients.recipe)
  ingredients: Ingredient[];
}
