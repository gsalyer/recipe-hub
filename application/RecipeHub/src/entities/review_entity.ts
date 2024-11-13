import type { ReviewData } from "@interfaces/review_interface";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { RegisteredUser } from "./user_entity";

@Entity({ name: "Review" })
export class Review extends BaseEntity implements ReviewData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "review_ID",
  })
  id: number;

  @Column({
    type: "text",
  })
  text: string;

  @Column({
    type: "date",
    name: "comment_date",
  })
  date: Date;

  @Column({
    type: 'tinyint',
    name: "star_rating",
  })
  starRating: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.reviews)
  recipe: Recipe;

  @ManyToOne(() => RegisteredUser, (user) => user.review)
  @JoinColumn({name: "fk_user"})
  user: RegisteredUser;


}
