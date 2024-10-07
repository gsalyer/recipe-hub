import { error } from "console";
import { AppDataSource } from "./data-source"
import { Registered_User } from "./entity/User"

AppDataSource.initialize().then(async () => {
    console.log("Connected to the database succesfully");

    //Creating a repository for the user table
    const userRepository = AppDataSource.getRepository(Registered_User);

    //Creating a new user
    const testUser = new Registered_User();
    testUser.first_name = "Diego";
    testUser.last_name = "martinez";
    testUser.username = "diego2004";
    testUser.password = "samplePassowrd";
    testUser.email = "diegom20@gmail.com";
    
    //Inserting new User into the repository
    await userRepository.save(testUser);

    //Extrating all the users from 'Registered_User'
    const users = await userRepository.find();
    console.log(users);





}).catch(error => {
    console.error("There has been an error", error);
})