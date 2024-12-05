import { BookmarkData } from "@interfaces/bookmark_interface";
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

@Entity({ name: "Bookmark_Recipes" })
export class Bookmark extends BaseEntity implements BookmarkData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "bookMark_ID",
  })
  id: number;

  @Column({
    type: "date",
    name: "date_added",
  })
  date: Date;

  @ManyToOne(() => User, (user) => user.bookmarks)
  @JoinColumn({name: "fk_user"})
  user: User;

  @ManyToOne(() => Recipe)
  @JoinColumn({name: "fk_recipe"})
  recipe: Recipe;
}
