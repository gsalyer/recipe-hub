import exp = require("constants"); //TODO: Needed?
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { RegisteredUser } from "./user_entity";

@Entity({ name: "Review" })
export class Review {
  @PrimaryGeneratedColumn({ name: "review_ID" })
  reviewID: number;

  @Column({
    type: "text",
  })
  comment: string;

  @Column({
    type: "date",
    name: "comment_date",
  })
  commentDate: Date;

  @Column({
    type: 'tinyint',
    name: "star_rating",
  })
  starRating: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.review)
  @JoinColumn({ name: "fk_recipe" })
  recipe: Recipe;

  @ManyToOne(() => RegisteredUser, (user) => user.review)
  @JoinColumn({name: "fk_user"})
  user: RegisteredUser;


}
