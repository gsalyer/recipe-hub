import "reflect-metadata"
import { DataSource } from "typeorm"
import { Registered_User } from './entity/User'

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "root123",
    database: "recipeHubDB",
    synchronize: false,
    logging: false,
    entities: [Registered_User],
    migrations: [],
    subscribers: [],
})
