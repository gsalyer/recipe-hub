import exp = require("constants")
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany,} from "typeorm"
import { RecipeToCookbook } from "./RecipeToCookbook"


@Entity({name: 'CookBook'})
export class Cookbook {


    @PrimaryGeneratedColumn({name: 'cookbook_ID'})
    cookbookID: number


    @Column({
        length: 45
    })
    name: string


    @Column({
        length: 300
    })
    description: string


    @OneToMany(() => RecipeToCookbook, (cookbookAssociative) => cookbookAssociative.cookbook)
    cookbookAssociative: RecipeToCookbook


}