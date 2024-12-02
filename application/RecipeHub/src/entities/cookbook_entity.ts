import { CookbookData } from "@interfaces/cookbook_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Challenge } from "./challenge_entity";
import { Notification } from "./notification_entity";
import { RecipeToCookbook } from "./recipetocookbook_entity";
import { UserToCookbook } from "./usertocookbook_entity";
import { User } from "./user_entity";

@Entity({ name: "Cookbook" })
export class Cookbook extends BaseEntity implements CookbookData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "cookbook_ID",
  })
  id: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  name: string;

  @Column({
    type: "text",
  })
  description: string;

  @Column({
    type: "bool",
  })
  private: boolean;

  @Column({
    type: "varchar",
    length: 225,
  })
  thumbnail: string;

  @OneToMany(
    () => RecipeToCookbook,
    (recipeToCookbook) => recipeToCookbook.cookbook,
  )
  recipeToCookbooks: RecipeToCookbook[];

  @OneToMany(() => Notification, (notification) => notification.cookbook)
  notifications: Notification[];

  @OneToMany(() => UserToCookbook, (userToCookbook) => userToCookbook.cookbook)
  userToCookbooks: UserToCookbook[];

  @OneToOne(() => Challenge, (challenge) => challenge.cookbook)
  challenge: Challenge;

  // @ManyToOne(() => User, (user) => user.cookbook)
  // @JoinColumn({ name: "fk_user" })
  // user: User;
}
