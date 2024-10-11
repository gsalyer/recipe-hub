// Essentially the .env file
export {}

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            AWS_RDS_LINK : string,
            AWS_RDS_USER : string,
            AWS_RDS_PASS : string,
            AWS_RDS_PORT : number,
            LOCAL_PORT : string
        }
    }
}

// TODO: Replace with dotenv