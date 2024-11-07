import { RecipeData } from "@interfaces/recipe_interface";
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
  @PrimaryGeneratedColumn({ name: "recipe_ID" })
  id: number;

  @Column({
    length: 45,
  })
  name: string;

  @Column({
    length: 1000,
  })
  instructions: string;

  @Column({
    name: "ingredient_list",
    length: 1000,
  })
  ingredientList: string;

  @Column({
    name: "difficulty_rating",
    length: 15,
  })
  difficultyRating: string;

  @Column({
    length: 1000,
  })
  image: string;

  @Column({ type: "double", name: "star_rating" })
  starRating: number;

  @Column()
  date: Date;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @ManyToMany(() => Cookbook, (cookbook) => cookbook.recipes)
  cookbooks: Cookbook[];

  @OneToMany(() => Review, (review) => review.recipe)
  reviews: Review[];
}
