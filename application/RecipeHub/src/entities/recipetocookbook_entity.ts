import { RecipeToCookbookData } from "@interfaces/recipetocookbook_interface";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cookbook } from "./cookbook_entity";
import { Recipe } from "./recipe_entity";

@Entity({ name: "RecipeToCookbook" })
export class RecipeToCookbook
  extends BaseEntity
  implements RecipeToCookbookData
{
  @PrimaryGeneratedColumn({
    type: "int",
    name: "recipe_to_cookbook_ID",
  })
  id: number;

  @Column({ type: "int" })
  recipeId: number;

  @Column({ type: "int" })
  cookbookId: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.recipeToCookbooks)
  recipe: Recipe;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.recipeToCookbooks)
  cookbook: Cookbook;
}
