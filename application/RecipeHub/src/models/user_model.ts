// TODO: Example model for user using TypeORM
import { Request, Response } from "express";
import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";
import { MysqlDataSource } from "../../config/data_source";

@Entity()
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column()
  password!: string;
}

const userRepository = MysqlDataSource.getRepository(User);

// Create new user
export const createUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const user = new User();
  user.name = name;
  user.email = email;
  user.password = password;

  await userRepository.save(user);
  res.send(user);
};

// Find user by email
export const findUserByEmail = async (req: Request, res: Response) => {
  const { email } = req.body;

  const user = await userRepository.findOneBy({ email });
  res.send(user);
};
