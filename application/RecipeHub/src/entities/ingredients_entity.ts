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
import { NutritionFacts } from "./nutrition_entity";


@Entity({ name: "Ingredients" })
export class Ingredients{
  @PrimaryGeneratedColumn({ name: "ingredient_ID" })
  ingredientID: number;

  @Column({
    type: "varchar",
    name: "ingredient_name",
    length: 45,
  })
  name: string;

  @Column({
    type: "double",
  })
  quantity: number

  @Column({
    type: "varchar",
    length: 10,
    name: "unit_name",
  })
  unitName: number

  @ManyToOne(() => Recipe, (recipe) => recipe.ingredients)
  @JoinColumn({name: "fk_recipe"})
  recipe: Recipe;

  @OneToMany(() => NutritionFacts, (nutrition) => nutrition.ingredients)
  nutrition: NutritionFacts;
}