import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Recipe } from "./recipe_entity";


@Entity({ name: "Review" })
export class Review {
  @PrimaryGeneratedColumn({ name: "review_ID" })
  reviewID: number;

  @Column({
    length: 1000,
  })
  comment: string;

  @Column({
    name: "comment_date",
  })
  commentDate: Date;

  @Column({
    name: "star_rating",
  })
  starRating: number;


  @ManyToOne(() => Recipe, (recipe) => recipe.review)
  @JoinColumn({ name: "fk_recipe" })
  recipe: Recipe;

}
