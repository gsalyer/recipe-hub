import { UserData } from "@/tests/user.test";
import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "Registered_User" })
export class User extends BaseEntity implements UserData {
  @PrimaryGeneratedColumn({ name: "user_ID" })
  id: number;

  @Column({
    name: "first_name",
    length: 45,
  })
  firstName: string;

  @Column({
    name: "last_name",
    length: 45,
  })
  lastName: string;

  @Column({
    length: 45,
  })
  username: string;

  @Column({
    length: 45,
  })
  email: string;

  @Column({
    length: 75,
  })
  password: string;
}
