import { ChallengeData } from "@interfaces/challenge_interface";
import {
  BaseEntity,
  Column,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cookbook } from "./cookbook_entity";

@Entity({ name: "Challenges" })
export class Challenge extends BaseEntity implements ChallengeData {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "challenge_ID",
  })
  id: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  name: string;

  @Column({
    type: "text",
  })
  description: string;

  @Column({
    type: "date",
    name: "begin_date",
  })
  begin: Date;

  @Column({
    type: "date",
    name: "end_date",
  })
  end: Date;

  @OneToOne(() => Cookbook, (cookbook) => cookbook.challenge)
  cookbook: Cookbook;
}
