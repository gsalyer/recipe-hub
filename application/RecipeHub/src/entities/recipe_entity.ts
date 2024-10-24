import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  ManyToMany,
} from "typeorm";
import { RegisteredUser } from "./user_entity";
import { Review } from "./review_entity";
import { Cookbook } from "./cookbook_entity";

@Entity({ name: "Recipe" })
export class Recipe {
  @PrimaryGeneratedColumn({ name: "recipe_ID" })
  recipeID: number;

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

  @ManyToOne(() => RegisteredUser, (user) => user.recipe)
  @JoinColumn({ name: "fk_user" })
  user: RegisteredUser;

  @ManyToMany(() => Cookbook, (cookbook) => cookbook.recipes)
  cookbooks: Cookbook[];

  @OneToMany(() => Review, (review) => review.recipe)
  review: Review;
}
