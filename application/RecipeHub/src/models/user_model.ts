// TODO: Example model for user using TypeORM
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
export const createUser = async () => {};

// Find user by email
export const findUserByEmail = async () => {};
