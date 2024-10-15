import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { Cookbook } from "./cookbook_entity";

@Entity({ name: "RecipeToCookbook" })
export class RecipeToCookbook {
  @PrimaryGeneratedColumn({ name: "recipe_to_cookbook_ID" })
  recipeToCookbookID: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.recipeAssociative)
  @JoinColumn({ name: "fk_recipe" })
  recipe: Recipe;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.cookbookAssociative)
  @JoinColumn({ name: "fk_cookbook" })
  cookbook: Cookbook;
}
