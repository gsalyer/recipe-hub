// TODO: Example model for user using TypeORM
import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";
import { AppDataSource } from "../config/data_source";

@Entity()
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;
}

const userRepository = AppDataSource.getRepository(User);

// Create new user
export const createUser = async (userData: {
  name: string;
  email: string;
  password: string;
}) => {
  const user = User.create();
  user.name = userData.name;
  user.email = userData.email;
  user.password = userData.password;

  await userRepository.save(user);
  return user;
};

// Find user by email
export const findUserByEmail = async (email: string) => {
  const user = await userRepository.findOneBy({ email });
  return user;
};
