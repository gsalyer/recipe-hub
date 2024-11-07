import { ReviewData } from "@interfaces/review_interface";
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
  @PrimaryGeneratedColumn({ name: "review_ID" })
  id: number;

  @Column({
    length: 1000,
  })
  text: string;

  @Column({
    name: "comment_date",
  })
  date: Date;

  @Column({
    name: "star_rating",
  })
  starRating: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.reviews)
  recipe: Recipe;
}
