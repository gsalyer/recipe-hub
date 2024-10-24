import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { Recipe } from "./recipe_entity";

@Entity({ name: "CookBook" })
export class Cookbook {
  @PrimaryGeneratedColumn({ name: "cookbook_ID" })
  cookbookID: number;

  @Column({
    length: 45,
  })
  name: string;

  @Column({
    length: 300,
  })
  description: string;

  @ManyToMany(() => Recipe, (recipe) => recipe.cookbooks)
  @JoinTable()
  recipes: Recipe[];
}
