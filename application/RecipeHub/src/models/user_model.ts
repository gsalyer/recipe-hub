import { Index } from "typeorm";
import { AppDataSource } from "../config/data_source";
import { RegisteredUser } from "./entities/Users";
import bcrypt from "bcrypt"
//Handles Database Logic concerning the User
interface DynamicObject{
    [index: string] : Function;
}

export const UserModel : DynamicObject = {};

//TODO: Implement Authenticate 
UserModel.authenticate = async function (inputUsername: string, inputPassword: string){
   
    const userRepository = await AppDataSource.getRepository(RegisteredUser);


    //Checking to see if the username 
    let user = await userRepository.find({
        where : {
            username: inputUsername,
        }
    })

    //If there is not a user return false else continue
    if(user.length == 0){
        return false;
    }

    //Check if the password match
   let checkPassword = bcrypt.compareSync(inputPassword, user[0].password)


    //Return false if theres no user otherwise return true and console.log the user
    if(checkPassword == false){
        return false;
    }else{
        console.log(user)
        return true;
    }




}


//TODO: Implement Register
UserModel.register = async function(inputFirstName: string, inputLastName: string, inputUsername: string, inputPassword: string, inputEmail: string){
    const userRepository = await AppDataSource.getRepository(RegisteredUser);
    const salt = bcrypt.genSaltSync(10);


    //Check if username already exists
    let userUsername = await userRepository.find({
        where: {
            username: inputUsername
        }
    })
   
    //If the username exist in the database return false
    if(!(userUsername.length === 0)){
        console.log('User already exist')
            return false
        }


    //Check if email already exist
    let userEmail = await userRepository.find({
        where: {
            email: inputEmail
        }
    })


    //If the email exist in the database return false
    if(!(userEmail.length === 0)){
        console.log('Email already exist')
        return false;
    }
   
    //If the username and email are unique then encrypt the password
    const hashPassword = bcrypt.hashSync(inputPassword, salt);


    //Username and email are unique and now the user is store in the database
    const newUser = new RegisteredUser()
    newUser.firstName = inputFirstName;
    newUser.lastName = inputLastName;
    newUser.username = inputUsername;
    newUser.password = hashPassword;
    newUser.email = inputEmail;


    await userRepository.save(newUser)


    console.log('The user has been stored succesfully into the database')


    return true;


   


}


UserModel.search = async function (searchStr : string){
    let tokens = searchStr.split(" ");
    let users : RegisteredUser[] = [];
    const userRepository = await AppDataSource.getRepository(RegisteredUser);

    console.log(tokens)

    //Search on each token
    for (let token of tokens){
        let result : RegisteredUser[] = await userRepository.find({
            where : [{firstName : token}, {lastName : token}]
        });
        users = users.concat(result);
    }

    //Remove duplicates
    // go through each user
    // if the userID doesn't exist in filtered
    // add that user
    // otherwise dont add that user

    //console.log(users)

    let filteredUsers : RegisteredUser[] = [];
    for (let user of users){
        if(!filteredUsers.find((fUser) => {
            return fUser.userID == user.userID
        })){
            filteredUsers.push(user);
        }
    }

    console.log(filteredUsers);
    return filteredUsers;
}