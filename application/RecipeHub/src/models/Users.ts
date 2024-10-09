// Handles Database Logic concerning the User
interface DynamicObject {
    [index: string] : Function; //Index Signature allows methods to be added dynamically
}

const UserModel : DynamicObject = {};

//TODO: Implement Authenticate
UserModel.authenticate = function(){};

//TODO: Implement Register
UserModel.register = function(){};

//TODO: Implement Search for Users
UserModel.search = function(){};