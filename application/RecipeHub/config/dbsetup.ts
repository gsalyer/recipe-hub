// Setup Database connection
import {Pool, createPool} from 'mysql2';
import awsCaBundle from 'aws-ssl-profiles';

// Setup DB connection pool - splits single DB thread into multiple local threads
const pool : Pool = createPool({
    // RDS Link
    host: process.env.AWS_RDS_LINK,
    // RDS SSL Requirement
    ssl: awsCaBundle,
    // RDS Port unspecified bc using default 3306 
    // Using recommended pool options provided by MYSQL2
    waitForConnections: true,
    connectionLimit: 20,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
});

export default pool;