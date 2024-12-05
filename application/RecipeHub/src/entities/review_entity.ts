import type { ReviewData } from "@interfaces/review_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { User } from "./user_entity";

@Entity({ name: "Review" })
export class Review extends BaseEntity implements ReviewData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "review_ID",
  })
  id: number;

  @Column({
    type: "text",
    name: "comment"
  })
  text: string;

  @Column({
    type: "date",
    name: "comment_date",
  })
  date: Date;

  @Column({
    type: "tinyint",
    name: "star_rating",
  })
  starRating: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.reviews)
  @JoinColumn({name: "fk_recipe"})
  recipe: Recipe;

  @ManyToOne(() => User, (user) => user.reviews)
  @JoinColumn({name: "fk_user"})
  user: User;
}
