import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToMany,
  OneToOne,
} from "typeorm";
import { Cookbook } from "./cookbook_entity";


@Entity({ name: "Challenges" })
export class Challenges {
  @PrimaryGeneratedColumn({ name: "challenge_ID" })
  challengeID: number;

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
    name: "end_date"
  })
  end: Date

  @OneToOne(() => Cookbook, (cookbook) => cookbook.challenge)
  @JoinColumn({name: "fk_cookbook"})
  cookbook: Cookbook;

}