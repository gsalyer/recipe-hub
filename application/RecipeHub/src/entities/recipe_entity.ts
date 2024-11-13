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
import { User } from "./user_entity";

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
    type: "varchar",
    length: 1000,
  })
  instructions: string;

  @Column({
    type: "varchar",
    name: "ingredient_list",
    length: 1000,
  })
  ingredientList: string;

  @Column({
    type: "varchar",
    name: "difficulty_rating",
    length: 15,
  })
  difficultyRating: string;

  @Column({
    type: "varchar",
    length: 1000,
  })
  image: string;

  @Column({
    type: "double",
    name: "star_rating",
  })
  starRating: number;

  @Column({
    type: "date",
  })
  date: Date;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @ManyToMany(() => Cookbook, (cookbook) => cookbook.recipes)
  cookbooks: Cookbook[];

  @OneToMany(() => Review, (review) => review.recipe)
  reviews: Review[];
}
