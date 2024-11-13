import exp = require("constants");
import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  OneToMany, 
  OneToOne
} from "typeorm";
import { RecipeToCookbook } from "./recipetocookbook_entity";
import { text } from "stream/consumers";
import { Notifications } from "./notifications_entity";
import { UserToCookbook } from "./usertocookbook_entity";
import { Challenges } from "./challenges_entity";

@Entity({ name: "CookBook" })
export class Cookbook extends BaseEntity implements CookbookData {
  @PrimaryGeneratedColumn({ name: "cookbook_ID" })
  id: number;

  @Column({
    type: "varchar",
    type: "varchar",
    length: 45,
  })
  name: string;

  @Column({
    type: 'text',
  })
  description: string;

  @Column({
    type: "tinyint",
  })
  private: boolean;

  @Column({
    type: "varchar",
    length: 225,
  })
  thumbnail: string;

  @OneToMany(
    () => RecipeToCookbook,
    (cookbookAssociative) => cookbookAssociative.cookbook
  )
  cookbookAssociative: RecipeToCookbook;

  @OneToMany(() => Notifications, (notification) => notification.cookbook)
  notification: Notifications;

  @OneToMany(() => UserToCookbook, (userToCookbook) => userToCookbook.cookbook)
  userToCookbook: UserToCookbook;

  @OneToOne(() => Challenges, (challenge) => challenge.cookbook)
  challenge: Challenges;
}
