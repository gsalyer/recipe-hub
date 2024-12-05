import { AppDataSource } from "@config/data_source";
import { User } from "@entities/user_entity";
import type { UserCreateData } from "@interfaces/user_interface";
// import { genSaltSync, hashSync } from "bcrypt";

const repository = AppDataSource.getRepository(User);

export const getByID = async (id: number): Promise<User | null> => {
  return await repository.findOneBy({ id });
};

export const getByUsername = async (username: string): Promise<User | null> => {
  return await repository.findOneBy({ username });
};

export const getByEmail = async (email: string): Promise<User | null> => {
  return await repository.findOneBy({ email });
};

// FIXME
export const create = async (data: UserCreateData): Promise<User | null> => {
  console.log("attempting to get user repository");
  const repository = AppDataSource.getRepository(User);

  // const salt = genSaltSync(10);

  // //Check if username already exists
  // let user = await repository.findOneBy({ username });
  // if (user !== null) {
  //   return null;
  // }

  // //Check if email already exist
  // user = await repository.findOneBy({ email });
  // if (user !== null) {
  //   return null;
  // }

  // //If the username and email are unique then encrypt the password
  // const hashPassword = hashSync(password, salt);

  //Username and email are unique and now the user is store in the database
  const user : User = repository.create(data);
 
  console.log(data);
  console.log(user);

  console.log("creation of new user");

  await repository.save(user);

  console.log("saving of new user");

  return user;
};
