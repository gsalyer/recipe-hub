import type { ReviewData } from "@interfaces/review_interface";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";

@Entity({ name: "Review" })
export class Review extends BaseEntity implements ReviewData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "review_ID",
  })
  id: number;

  @Column({
    type: "varchar",
    length: 1000,
  })
  text: string;

  @Column({
    type: "date",
    name: "comment_date",
  })
  date: Date;

  @Column({
    type: "double",
    name: "star_rating",
  })
  starRating: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.reviews)
  recipe: Recipe;
}
