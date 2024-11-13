import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { RegisteredUser } from "./user_entity";
import { Recipe } from "./recipe_entity";


@Entity({ name: "Bookmark_Recipes" })
export class BookmarkRecipes{
  @PrimaryGeneratedColumn({ name: "bookMark_ID" })
  bookmarkID: number;

  @Column({
    type: "date",
    name: "date_added",
  })
  date: Date;

  @ManyToOne(() => RegisteredUser, (user) => user.bookmark)
  @JoinColumn({name: "fk_user"})
  user: RegisteredUser;

  @ManyToOne(() => Recipe, (recipe) => recipe.bookmark)
  @JoinColumn({name: "fk_recipe"})
  recipe: Recipe;

}