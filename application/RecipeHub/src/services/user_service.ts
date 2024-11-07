import { AppDataSource } from "@config/data_source";
import { User } from "@entities/user_entity";
import type { UserCreateData } from "@interfaces/user_interface";
import { genSaltSync, hashSync } from "bcrypt";

const userRepository = AppDataSource.getRepository(User);

export const getUserByID = async (id: number): Promise<User | null> => {
  return await userRepository.findOneBy({ id });
};

export const getUserByUsername = async (
  username: string,
): Promise<User | null> => {
  return await userRepository.findOneBy({ username });
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  return await userRepository.findOneBy({ email });
};

// FIXME
export const register = async (data: UserCreateData): Promise<User | null> => {
  const { firstName, lastName, username, password, email } = data;
  const userRepository = AppDataSource.getRepository(User);
  const salt = genSaltSync(10);

  //Check if username already exists
  let user = await userRepository.findOneBy({
    username,
  });

  if (user !== null) {
    console.log("User already exist");
    return null;
  }

  //Check if email already exist
  user = await userRepository.findOneBy({ email });

  if (user !== null) {
    console.log("Email already exist");
    return null;
  }

  //If the username and email are unique then encrypt the password
  const hashPassword = hashSync(password, salt);

  //Username and email are unique and now the user is store in the database
  user = new User();
  user.firstName = firstName;
  user.lastName = lastName;
  user.username = username;
  user.password = hashPassword;
  user.email = email;

  await userRepository.save(user);

  return user;
};
