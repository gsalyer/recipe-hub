import { AppDataSource } from "@config/data_source";
import { Cookbook } from "@entities/cookbook_entity";
import type { CookbookCreateData } from "@interfaces/cookbook_interface";
import { UserToCookbook } from "@entities/usertocookbook_entity";
import { RecipeToCookbook } from "@entities/recipetocookbook_entity";
import { Like } from "typeorm";
import type { User } from "@entities/user_entity";

const repository = AppDataSource.getRepository(Cookbook);
const userToCookbook = AppDataSource.getRepository(UserToCookbook);
const recipeToCookbook = AppDataSource.getRepository(RecipeToCookbook);

//Checks if the user is the owner
export const cookbookOwner = async (
  userID: number,
  cookbookID: number,
): Promise<boolean> => {
  const permission = 0;

  const owner = await userToCookbook
    .createQueryBuilder("utc")
    .where("utc.fk_user = :userID", { userID })
    .andWhere("utc.fk_cookbook = :cookbookID", { cookbookID })
    .andWhere("utc.permission_level = :permission", { permission })
    .getExists();

  return owner;
};

//Check if the user has permission (we still need to figure out how permission will work)
export const permission = async (
  userID: number,
  cookbookID: number,
): Promise<boolean> => {
  const permission = await userToCookbook
    .createQueryBuilder("utc")
    .where("utc.fk_user = :userID", { userID })
    .andWhere("utc.fk_cookbook = :cookbookID", { cookbookID })
    .getExists();

  return permission;
};

export const create = async (data: CookbookCreateData): Promise<Cookbook> => {
  console.log("Inserting cookbook in db");

  console.log(data);

  let cookbook: Cookbook = repository.create(data);

   cookbook = await repository.save(cookbook);

   console.log(`Cookbook ID: ${cookbook.id}` )

  return cookbook;
};

export const getByID = async (id: number): Promise<Cookbook | null> => {
  const cookbook: Cookbook | null = await repository.findOneBy({
    id,
  });

  return cookbook;
};

export const getByUser = async (userId: number): Promise<UserToCookbook[]> => {
  try {

    const cookbooks = await userToCookbook.find({
      where: { user: { id: userId } },
      relations: ["cookbook", "cookbook.user"], 
    });

    
    return cookbooks;

  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch data.");
  }
};

export const deleteCookbook = async (id: number): Promise<void> => {
  await repository.delete(id);
};


export const removeCollaborator = async (
  userID: number,
  cookbookID: number,
):Promise<void> => {
  try {
    await userToCookbook.delete({
      user: { id: userID },
      cookbook: { id: cookbookID },
    });
  } catch (error) {
    console.log(error);
  }
};

export const setCookbookVisibility = async (
  id: number,
  visibility: boolean,
): Promise<void> => {
  try {
    await repository.update(id, { private: !visibility });
  } catch (error) {
    throw new Error("Failed to set cookbook visibility");
  }
};

export const getRecipesByCookbook = async (
  cookbookID: number,
): Promise<RecipeToCookbook[]> => {
  try {
    const recipeFromCookbook: RecipeToCookbook[] = await recipeToCookbook.find({
      where: { cookbook: { id: cookbookID } },
      relations: ["recipe", "recipe.user"],
    });

    console.log("Succesfully fetched the recipes");
    return recipeFromCookbook;
  } catch (error) {
    console.error("Error fetching recipes by cookbook:", error);
    throw new Error("Failed to fetch recipes by cookbook.");
  }
};

//Doesnt delete the recipe only breaks the realtion between cookbook and recipe
export const removeRecipe = async (id: number): Promise<void> => {
  try {
    await recipeToCookbook.delete(id);
  } catch (error) {
    throw new Error();
  }
};


export const search = async (searchStr: string): Promise<Cookbook[]> => {
  try {
    const cookbook: Cookbook[] = await repository.find({
      where: { name: Like(`%${searchStr}%`), private : true },
      relations: ['user'], 
    });

    console.log(cookbook);

    return cookbook;
  } catch (error) {
    console.log(error);
    throw new Error();
  }
};

//Adding existing recipe (Not known if we are going to implement it)
export const addRecipe = async (cookbookID: number, recipeID: number): Promise<void> => {
  try {
    const newRecipeToCookbook = recipeToCookbook.create({
      cookbook: { id: cookbookID },
      recipe: { id: recipeID },
    });

    await recipeToCookbook.save(newRecipeToCookbook);

  } catch (error) {
    throw new Error();
  }
};

export const getAllPublicCookbooks = async (): Promise<Cookbook[]> =>{
  try {

    const cookbooks: Cookbook[] = await repository.find({where: {private: false}})

    return cookbooks;

  } catch (error) {
    console.log(error);
    throw new Error();
    
  }
}

export const addCollaborator = async (user: User | null, cookbook: Cookbook | null): Promise<void> =>{
  try {

    if (user === null || cookbook == null) {
      return;
    }

    const newUser = new UserToCookbook();

    newUser.user = user;
    newUser.cookbook = cookbook;
    newUser.permission = 1;

    await userToCookbook.save(newUser);


  } catch (error) {
    console.log(error);
    throw new Error();
    
  }
}

//List of collaborators in a cookbook
export const collaborators = async (cookbookID: number): Promise<UserToCookbook[]> =>{
  try {

    const users : UserToCookbook[] = await userToCookbook.find({
      where:{
        cookbook: {id :cookbookID},
        permission: 1
      },
      relations: ["user"]
    })

    return users;


  } catch (error) {
    console.log(error)
    throw new Error()
  }
}

//Cookbook edits

//Edit Name
export const cookbookNameEdit = async (cookbookID: number, newName: string): Promise<void> => {
  try {

    await repository.update(cookbookID, {name: newName})

    
  } catch (error) {
    console.log(error);
    throw new Error();
    
  }
}

export const cookbookDescriptionEdit = async (cookbookID: number, newDescription: string): Promise<void> => {
  try {
    await repository.update(cookbookID, {description: newDescription})

  } catch (error) {
    console.log(error);
    throw new Error();
    
  }
}

export const cookbookThumbnailEdit = async (cookbookID: number, newThumbnail: string): Promise<void> => {
  try {

    await repository.update(cookbookID, {thumbnail: newThumbnail})
  } catch (error) {
    console.log(error);
    throw new Error();
    
  }
}

