import { DataSource } from "typeorm";
import { User } from "../src/models/user_model";
import awsCaBundle from "aws-ssl-profiles";
const env = process.env;

export const MysqlDataSource = new DataSource({
  type: "mysql",
  host: env.AWS_RDS_LINK,
  port: Number(env.AWS_RDS_PORT),
  ssl: awsCaBundle,
  username: env.AWS_RDS_USER,
  password: env.AWS_RDS_PASS,
  entities: [
    User
  ],
});

MysqlDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });

// TODO: Possibly need to export after initialization
