import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { RegisteredUser } from "./user_entity";
import { Cookbook } from "./cookbook_entity";


@Entity({ name: "UserToCookbook" })
export class UserToCookbook {
  @PrimaryGeneratedColumn({ name: "userCookbook_ID" })
  userCookbookID: number;

  @Column({
    type: "tinyint",
    name: "permission_level",
  })
  permission: number;

  @ManyToOne(() => RegisteredUser, (user) => user.userToCookbook)
  @JoinColumn({name: "fk_user"})
  user: RegisteredUser;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.userToCookbook)
  @JoinColumn({name: "fk_cookbook"})
  cookbook: Cookbook;



}