import { RecipeToTagData } from "@interfaces/recipetotag_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { Tag } from "./tag_entity";

@Entity({ name: "RecipeTags" })
export class RecipeToTag extends BaseEntity implements RecipeToTagData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "recipeTag_ID",
  })
  id: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.recipeToTags)
  @JoinColumn({name: 'fk_recipe'})
  recipe: Recipe;

  @ManyToOne(() => Tag, (tag) => tag.recipeToTags)
  @JoinColumn({name: 'fk_tag'})
  tag: Tag;
}
