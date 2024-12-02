import { AppDataSource } from "@config/data_source";
import { Bookmark } from "@entities/bookmark_entity";
import type { Recipe } from "@entities/recipe_entity";
import type { User } from "@entities/user_entity";


const repository = AppDataSource.getRepository(Bookmark);
export const bookmarkARecipe = async (user : User, recipe : Recipe): Promise<Bookmark> => {
    //create a link between user and recipe
    const bookmark : Bookmark = repository.create({user, recipe});
    bookmark.date = new Date(Date.now());
    return await repository.save(bookmark);
}

export const getBookmark = async (user : User, recipe : Recipe): Promise<Bookmark | null> => {
    const bookmark = await repository.findOne({
        where : {
            user : user,
            recipe : recipe
        }
    })
    return bookmark;
}

export const deleteBookmark = async (bookmark : Bookmark) : Promise<boolean> => {
    const result = await repository.delete(bookmark.id);
    if (result.affected === 0){
        return false;
    }
    return true;
}

export const getAllBookmarkedRecipesFromUser = async (user : User) : Promise<Recipe[]> => {
    const bookmarks : Bookmark[] = await repository.find({
        relations : {
            recipe: true
        },
        where: {
            user : user
        }
    })

    const recipes : Recipe[] = []
    for (const element of bookmarks){
        recipes.push(element.recipe);
    }

    return recipes;
}