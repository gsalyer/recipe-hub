import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";
import { Tags } from "./tags_entity";


@Entity({ name: "RecipeTags" })
export class RecipeTags {
  @PrimaryGeneratedColumn({ name: "recipeTag_ID" })
  recipeTagID: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.recipeTags)
  @JoinColumn({name: "fk_recipe"})
  recipe: Recipe

  @ManyToOne(() => Tags, (tags) => tags.recipeTags)
  @JoinColumn({name: "fk_tag"})
  tags: Tags;

}