import { AppDataSource } from "@config/data_source";
import { Ingredient } from "@entities/ingredient_entity";
import { Recipe } from "@entities/recipe_entity";
import { IngredientData } from "@interfaces/ingredient_interface";

const repository = AppDataSource.getRepository(Ingredient);

export const createIngredient = async (data : IngredientData, recipeEntity : Recipe) : Promise<Ingredient> => {
    let ingredient : Ingredient = repository.create(data);
    ingredient.recipe = recipeEntity;
    ingredient = await repository.save(ingredient);

    console.log(`Ingredient has been saved: ${ingredient.id}  ${ingredient.name}  ${ingredient.quantity}  ${ingredient.unit}`);
    return ingredient;
}

export const getIngredientsFromRecipe = async (recipeEntity: Recipe) : Promise<Ingredient[]> => {
    const ingredients : Ingredient[] = await repository.find({
        where : {
            recipe : recipeEntity,
        }
    })

    return ingredients;
}