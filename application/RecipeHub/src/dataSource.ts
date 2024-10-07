import "reflect-metadata"
import { DataSource } from "typeorm"
import { RegisteredUser } from './entity/User'

const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "root123",
    database: "recipeHubDB",
    synchronize: false,
    logging: false,
    entities: [RegisteredUser],
    migrations: [],
    subscribers: [],
})

AppDataSource.initialize().then(() => {
    console.log('Database has connected');
}).then((err) => {
    console.error(err)
})

export { AppDataSource }
