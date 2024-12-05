import { TagData } from "@interfaces/tag_interface";
import {
  BaseEntity,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { RecipeToTag } from "./recipetotag_entity";

@Entity({ name: "Tags" })
export class Tag extends BaseEntity implements TagData {
  @PrimaryGeneratedColumn({ name: "tag_ID" })
  id: number;

  @Column({
    type: "varchar",
    length: 45,
  })
  tag: string;

  @Column({
    type: "tinyint",
  })
  count: number;

  @OneToMany(() => RecipeToTag, (recipeToTag) => recipeToTag.tag)
  recipeToTags: RecipeToTag[];
}
