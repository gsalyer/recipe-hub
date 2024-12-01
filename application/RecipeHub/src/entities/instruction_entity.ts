import { InstructionData } from "@interfaces/instruction_interface";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Recipe } from "./recipe_entity";

@Entity({ name: "Instructions" })
export class Instruction extends BaseEntity implements InstructionData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "instruction_ID",
  })
  id: number;

  @Column({
    type: "tinyint",
    name: "steps"
  })
  steps: number;

  @Column({
    type: "text",
  })
  instructions: string;

  @Column({
    type: "varchar",
    length: "225",
  })
  image: string;

  @ManyToOne(() => Recipe, (recipe) => recipe.instructions)
  @JoinColumn({name : "fk_recipe"})
  recipe: Recipe;
}
