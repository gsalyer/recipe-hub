// Essentially the .env file
declare global {
    namespace NodeJS {
        interface ProcessEnv {
            AWS_RDS_LINK : string = "database-test1.c7sguwa00v51.us-west-1.rds.amazonaws.com",
            AWS_RDS_USER : string = "admin",
            AWS_RDS_PASS : string = "TeamPhyveT5",
            AWS_RDS_PORT : number = 3306,
            LOCAL_PORT : string = "3000"
        }
    }
}

// TODO: Replace with dotenv