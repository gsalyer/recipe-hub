import { AppDataSource } from "@config/data_source";
import { Instruction } from "@entities/instruction_entity";
import { Recipe } from "@entities/recipe_entity";
import { InstructionData } from "@interfaces/instruction_interface";

const repository = AppDataSource.getRepository(Instruction);

export const createInstruction = async (data : InstructionData, recipeEntity : Recipe) : Promise<Instruction> => {
    let instruction = repository.create(data);
    instruction.recipe = recipeEntity;
    instruction = await repository.save(instruction);

    console.log(`Instruction has been saved: ${instruction.id}  ${instruction.instructions}  ${instruction.image}`);
    return instruction;
}