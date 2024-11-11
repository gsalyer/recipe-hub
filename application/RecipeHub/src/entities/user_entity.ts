import type { UserData } from "@interfaces/user_interface";
import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "Registered_User" })
export class User extends BaseEntity implements UserData {
  @PrimaryGeneratedColumn({ name: "user_ID" })
  id: number;

  @Column({
    type: "text",
    name: "first_name",
    length: 45,
  })
  firstName: string;

  @Column({
    type: "text",
    name: "last_name",
    length: 45,
  })
  lastName: string;

  @Column({
    type: "text",
    length: 45,
  })
  username: string;

  @Column({
    type: "text",
    length: 45,
  })
  email: string;

  @Column({
    type: "text",
    length: 75,
  })
  password: string;
}
