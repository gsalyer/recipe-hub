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


@Entity({ name: "Instructions" })
export class Instructions {
  @PrimaryGeneratedColumn({ name: "instruction_ID" })
  instructionID: number;

  @Column({
    type: "text",
  })
  instructions: string;

  @Column({
    type: "varchar",
    length: "225"
  })
  image: string;

  @ManyToOne(() => Recipe, (recipe) => recipe.instructions)
  @JoinColumn({name: "fk_recipe"})
  recipe: Recipe;

}