import type { CookbookData } from "@interfaces/cookbook_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";

@Entity({ name: "CookBook" })
export class Cookbook extends BaseEntity implements CookbookData {
  @PrimaryGeneratedColumn({ name: "cookbook_ID" })
  id: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  name: string;

  @Column({
    type: "string",
    length: 300,
  })
  description: string;

  @ManyToMany(() => Recipe, (recipe) => recipe.cookbooks)
  @JoinTable()
  recipes: Recipe[];
}
