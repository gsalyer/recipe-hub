import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { RegisteredUser } from "./user_entity";
import { Cookbook } from "./cookbook_entity";


@Entity({ name: "Notifications" })
export class Notifications {
  @PrimaryGeneratedColumn({ name: "notification_ID" })
  notificationID: number;


  @ManyToOne(() => RegisteredUser, (user) => user.notification)
  @JoinColumn({name: "fk_user"})
  user: RegisteredUser;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.notification)
  @JoinColumn({name: "fk_cookbook"})
  cookbook: Cookbook;


}