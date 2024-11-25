import { RecipeToCookbookData } from "@interfaces/recipetocookbook_interface";
import {
  BaseEntity,
  Entity,
  JoinColumn,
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

  @ManyToOne(() => Recipe, (recipe) => recipe.recipeToCookbooks)
  @JoinColumn({ name: "fk_recipe" })
  recipe: Recipe;

  @ManyToOne(() => Cookbook, (cookbook) => cookbook.recipeToCookbooks)
  @JoinColumn({ name: "fk_cookbook" })
  cookbook: Cookbook;
}
