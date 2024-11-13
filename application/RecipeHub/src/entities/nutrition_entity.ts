import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Ingredients } from "./ingredients_entity";


@Entity({ name: "Nutrition_Facts" })
export class NutritionFacts {
  @PrimaryGeneratedColumn({ name: "nutrition_ID" })
  nutritionID: number;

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

  @ManyToOne(() => Ingredients, (ingredients) => ingredients.nutrition)
  @JoinColumn({name: "fk_ingredients"})
  ingredients: Ingredients;


}