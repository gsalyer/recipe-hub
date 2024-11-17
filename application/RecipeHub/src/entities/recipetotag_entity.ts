import { RecipeToTagData } from "@interfaces/recipetotag_interface";
import {
  BaseEntity,
  Column,
  Entity,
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

  @Column({
    type: "int",
    name: "fk_recipe",
  })
  recipeId: number;

  @Column({
    type: "int",
    name: "fk_tag",
  })
  tagId: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.recipeToTags)
  recipe: Recipe;

  @ManyToOne(() => Tag, (tag) => tag.recipeToTags)
  tag: Tag;
}
