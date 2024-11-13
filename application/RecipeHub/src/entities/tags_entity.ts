import exp = require("constants");
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { RecipeTags } from "./recipetags_entity";


@Entity({ name: "Tags" })
export class Tags {
  @PrimaryGeneratedColumn({ name: "tag_ID" })
  tagID: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  tag: string;

  @Column({
    type: "tinyint",
  })
  count: number;
  
  @OneToMany(() => RecipeTags, (recipeTags) => recipeTags.tags)
  recipeTags: RecipeTags;

}