import { NutritionData } from "@interfaces/nutrition_interface";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Ingredient } from "./ingredient_entity";

@Entity({ name: "Nutrition_Facts" })
export class Nutrition extends BaseEntity implements NutritionData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "nutrition_ID",
  })
  id: number;

  @Column({
    type: "varchar",
    name: "nutrition_name",
    length: 45,
  })
  name: string;

  @Column({
    type: "double",
  })
  quantity: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  units: string;

  @ManyToOne(() => Ingredient, (ingredient) => ingredient.nutritions)
  ingredient: Ingredient;
}
// FIXME
