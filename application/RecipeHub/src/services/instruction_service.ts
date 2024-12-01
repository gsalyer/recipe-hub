import { AppDataSource } from "@config/data_source";
import { Instruction } from "@entities/instruction_entity";
import type { Recipe } from "@entities/recipe_entity";
import type { InstructionData } from "@interfaces/instruction_interface";

const repository = AppDataSource.getRepository(Instruction);

export const createInstruction = async (data : InstructionData, recipeEntity : Recipe) : Promise<Instruction> => {
    let instruction = repository.create(data);
    instruction.recipe = recipeEntity;
    instruction = await repository.save(instruction);

    console.log(`Instruction has been saved: ${instruction.id}  ${instruction.instructions}  ${instruction.image}`);
    return instruction;
}

export const getInstructionsFromRecipe = async (recipeEntity : Recipe) : Promise<Instruction[]> => {
    const instructions = await repository.find({
        where: {
            recipe: recipeEntity,
        },
        order : {
            steps : "ASC"
        }
    })
    return instructions;
}

export const clearInstructionsFromRecipe = async (recipeEntity : Recipe) : Promise<boolean> => {
    const result = await repository.delete({recipe : recipeEntity});
    if (result.affected === 0){
        return false;
    }
    return true;
}