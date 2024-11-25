//TODO: Needed?
import { UserData } from "@interfaces/user_interface";
import {
  BaseEntity,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Bookmark } from "./bookmark_entity";
import { Notification } from "./notification_entity";
import { Recipe } from "./recipe_entity";
import { Review } from "./review_entity";
import { UserToCookbook } from "./usertocookbook_entity";
import { Cookbook } from "./cookbook_entity";

@Entity({ name: "Registered_User" })
export class User extends BaseEntity implements UserData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "user_ID",
  })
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
    length: 45,
  })
  email: string;

  @Column({
    type: "varchar",
    length: 75,
  })
  password: string;

  @OneToMany(() => Recipe, (recipe) => recipe.user)
  recipes: Recipe[];

  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications: Notification[];

  @OneToMany(() => Bookmark, (bookmark) => bookmark.user)
  bookmarks: Bookmark[];

  @OneToMany(() => UserToCookbook, (userToCookbook) => userToCookbook.user)
  userToCookbooks: UserToCookbook[];

  @OneToMany(() => Cookbook, (cookbook) => cookbook.user)
  cookbook: Cookbook;
}
