import { DataSource } from "typeorm";
import { User } from "../models/user_model";
import awsCaBundle from "aws-ssl-profiles";


export const MysqlDataSource = new DataSource({
  type: "mysql",
  host: process.env.AWS_RDS_LINK,
  port: Number(process.env.AWS_RDS_PORT),
  ssl: awsCaBundle,
  username: process.env.AWS_RDS_USER,
  password: process.env.AWS_RDS_PASS,
  entities: [User],
});

MysqlDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });

// TODO: Possibly need to export after initialization
