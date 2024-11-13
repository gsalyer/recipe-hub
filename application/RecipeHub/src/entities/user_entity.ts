import exp = require("constants"); //TODO: Needed?
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { Review } from "./review_entity";
import { Notifications } from "./notifications_entity";
import { BookmarkRecipes } from "./bookmark_entity";
import { UserToCookbook } from "./usertocookbook_entity";

@Entity({ name: "Registered_User" })
export class User extends BaseEntity implements UserData {
  @PrimaryGeneratedColumn({ 
    type: "int",
    name: "user_ID" })
  id: number;

  @Column({
    type: "varchar",
    name: "name",
    length: 45,
  })
  nickname: string;

  @Column({
    type: "varchar",
    length: 45,
  })
  username: string;

  @Column({
    type: "varchar",
    length: 75,
  })
  password: string;

  @Column({
    type: "varchar",
    length: 45,
  })
  email: string;

  @OneToMany(() => Recipe, (recipe) => recipe.user)
  @JoinColumn({ name: "fk_recipe" })
  recipe: Recipe;

  @OneToMany(() => Review, (review) => review.user)
  review: Review;

  @OneToMany(() => Notifications, (notification) => notification.user)
  notification: Notifications;

  @OneToMany(() => BookmarkRecipes, (bookmark) => bookmark.user)
  bookmark: BookmarkRecipes;

  @OneToMany(() => UserToCookbook, (userToCookbook) => userToCookbook.user)
  userToCookbook: UserToCookbook;
}
