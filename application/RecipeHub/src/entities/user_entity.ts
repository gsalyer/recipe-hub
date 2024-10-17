import exp = require("constants"); //TODO: Needed?
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Recipe } from "./recipe_entity";

@Entity({ name: "Registered_User" })
export class RegisteredUser {
  @PrimaryGeneratedColumn({ name: "user_ID" })
  userID: number;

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
    length: 75,
  })
  password: string;

  @Column({
    length: 45,
  })
  email: string;

  @OneToMany(() => Recipe, (recipe) => recipe.user)
  @JoinColumn({ name: "fk_recipe" })
  recipe: Recipe;
}
