import { AppDataSource } from "@config/data_source";
import { Recipe } from "@entities/recipe_entity";
import { RecipeToTag } from "@entities/recipetotag_entity";
import { Tag } from "@entities/tag_entity";
import { TagData } from "@interfaces/tag_interface";

const repository = AppDataSource.getRepository(Tag);
const recipeTagRepo = AppDataSource.getRepository(RecipeToTag);

export const searchTag = async (searchStr : string) : Promise<Tag | null> => {
    const tag = await repository.findOneBy({tag : searchStr});
    return tag;
}

export const incrementTagCounter = async (tag : Tag) : Promise<Tag> => {
    tag.count++;
    return await repository.save(tag);
}

export const createTag = async (data : TagData) : Promise<Tag> => {
    const tag : Tag = repository.create(data);
    tag.count = 1;
    return await repository.save(tag);
}

export const linkTagToRecipe = async (recipe : Recipe, tag : Tag) : Promise<RecipeToTag> => {
    let recipeTagLink = recipeTagRepo.create()
    recipeTagLink.recipe = recipe;
    recipeTagLink.tag = tag;
    recipeTagLink = await recipeTagRepo.save(recipeTagLink);
    return recipeTagLink;
}