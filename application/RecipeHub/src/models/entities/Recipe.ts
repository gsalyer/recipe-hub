import exp = require("constants")
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Double,} from "typeorm"
import { RegisteredUser } from "./Users"
import { RecipeToCookbook } from "./RecipeToCookbook"

@Entity({name: 'Recipe'})
export class Recipe {


    @PrimaryGeneratedColumn({name: 'recipe_ID'})
    recipeID: number


    @Column({
        length: 45
    })
    name: string


    @Column({
        length: 1000
    })
    instructions: string


    @Column({
        name: 'ingredient_list',
        length: 1000
    })
    ingredientList: string


    @Column({
        name: 'difficulty_rating',
        length:15
    })
    difficultyRating: string


    @Column({
        length: 1000
    })
    image: string


    @Column({type: "double", name: 'star_rating'})
    starRating: number


    @Column()
    date: Date


    @ManyToOne(() => RegisteredUser, (user) => user.recipe)
    @JoinColumn({name: 'fk_user'})
    user: RegisteredUser


    @OneToMany(() => RecipeToCookbook, (recipeAssociative) => recipeAssociative.recipe)
    recipeAssociative: RecipeToCookbook


}