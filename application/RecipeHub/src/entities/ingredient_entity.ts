import { IngredientData } from "@interfaces/ingredient_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Nutrition } from "./nutrition_entity";
import { Recipe } from "./recipe_entity";

@Entity({ name: "Ingredients" })
export class Ingredient extends BaseEntity implements IngredientData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "ingredient_ID",
  })
  id: number;

  @Column({
    type: "varchar",
    name: "ingredient_name",
    length: 45,
  })
  name: string;

  @Column({
    type: "double",
  })
  quantity: number;

  @Column({
    type: "varchar",
    length: 10,
    name: "unit_name",
  })
  unit: string;

  @ManyToOne(() => Recipe, (recipe) => recipe.ingredients)
  @JoinColumn({name : "fk_recipe"})
  recipe: Recipe;

  @OneToMany(() => Nutrition, (nutrition) => nutrition.ingredient)
  nutritions: Nutrition[];
}
