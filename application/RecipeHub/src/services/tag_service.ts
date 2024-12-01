import { AppDataSource } from "@config/data_source";
import type { Recipe } from "@entities/recipe_entity";
import { RecipeToTag } from "@entities/recipetotag_entity";
import { Tag } from "@entities/tag_entity";
import type { TagData } from "@interfaces/tag_interface";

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

export const linkTagToRecipe = async (recipe : Recipe, tag : Tag) : Promise<RecipeToTag | null> => {

    const result = await recipeTagRepo.findOne({
        where : {
            recipe : recipe,
            tag : tag
        }
    })

    if(result !== null){
        console.log("Tag is already linked to the Recipe, no need to create a new one");
        return null;
    }
    else{
        let recipeTagLink = recipeTagRepo.create()
        recipeTagLink.recipe = recipe;
        recipeTagLink.tag = tag;
        recipeTagLink = await recipeTagRepo.save(recipeTagLink);
        return recipeTagLink;
    }
}

export const clearTagToRecipeLink = async (recipe : Recipe) : Promise<boolean> => {
    const result = await recipeTagRepo.delete({recipe : recipe});
    if (result.affected === 0){
        return false;
    }
    return true;
}

export const getTagsFromRecipe = async (recipeEntity : Recipe) : Promise<Tag[]> => {
    //Having trouble writing a single query to just grab the Tags.
    const recipeToTag : RecipeToTag[] = await recipeTagRepo.find({
        relations : {
            tag : true
        },
        where : {
            recipe : recipeEntity,
        }
    })

    //need this loop to parse out the Tag entities
    const tags : Tag[] = [];
    for (const tag of recipeToTag){
        tags.push(tag.tag);
    }
    
    return tags;
}