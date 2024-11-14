import { NotificationData } from "@interfaces/notification_interface";
import { BaseEntity, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cookbook } from "./cookbook_entity";
import { User } from "./user_entity";

@Entity({ name: "Notifications" })
export class Notification extends BaseEntity implements NotificationData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "notification_ID",
  })
  id: number;

  @ManyToOne(() => User, (user) => user.notifications)
  user: User;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.notifications)
  cookbook: Cookbook;
}
// FIXME
