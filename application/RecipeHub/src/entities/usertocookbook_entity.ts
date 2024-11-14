import { UserToCookbookData } from "@interfaces/usertocookbook_interface";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cookbook } from "./cookbook_entity";
import { User } from "./user_entity";

@Entity({ name: "UserToCookbook" })
export class UserToCookbook extends BaseEntity implements UserToCookbookData {
  @PrimaryGeneratedColumn({ name: "userCookbook_ID" })
  id: number;

  @Column({
    type: "int",
  })
  userId: number;

  @Column({
    type: "int",
  })
  cookbookId: number;

  @Column({
    type: "tinyint",
    name: "permission_level",
  })
  permission: number;

  @ManyToOne(() => User, (user) => user.userToCookbooks)
  user: User;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.userToCookbooks)
  cookbook: Cookbook;
}
