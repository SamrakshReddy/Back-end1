import exp from "express";
import { UserModel } from "../models/usermodel.js";
import { hash, compare } from "bcryptjs";
import jwt from "jsonwebtoken";
import { verifyToken } from "../Middlewares/verifytoken.js";

export const userApp = exp.Router();

//POST a new user
userApp.post('/user', async (req, res) => {
    let newUser = req.body;
    //hash the password
    let hashedPassword = await hash(newUser.password, 12);
    //replace plain password with hash password
    newUser.password = hashedPassword;
    let newUserDoc = new UserModel(newUser);
    await newUserDoc.save();
    res.status(201).json({ message: "user", payload: newUserDoc });
});

userApp.post('/auth', async (req, res) => {
    //get user cred obj
    let userCred = req.body;
    //check for username
    let userOfDB = await UserModel.findOne({ username: userCred.username });
    //if user is not found
    if (userOfDB === null) {
        return res.status(404).json({ message: "Invalid username" });
    }
    //compare password
    let status = await compare(userCred.password, userOfDB.password);
    //if password are not matched
    if (status === false) {
        return res.status(404).json({ message: "Invalid password" });
    }
    //create signed token
    let signedToken = jwt.sign(
        { username: userCred.username },
        'abcdef',
        { expiresIn: '30s' }
    ); //the token should as small as possible

    //save the token as httpOnly cookie
    res.cookie('token', signedToken, {
        httpOnly: true, //it is httpOnly cookie
        secure: false,
        sameSite: "lax" //lax provides moderate level security
    });

    //send token in response
    res.status(200).json({ message: "Login success" });
});

//GET all users
userApp.get("/users", async (req, res) => {
    const userList = await UserModel.find(); //projections
    res.status(200).json(userList);
});

//get user by objectID
userApp.get("/users/:id", async (req, res) => {
    let objID = req.params.id;
    let userObj = await UserModel.findById(objID);
    res.status(200).json({ message: "user", payload: userObj });
});

//Update user
userApp.put("/users/:id", async (req, res) => {
    //get objectID from url params
    let objID = req.params.id;
    //get modifiedUser from req
    let modifiedUser = req.body;
    //makeupdate
    let latestUser = await UserModel.findByIdAndUpdate(
        objID,
        { $set: { ...modifiedUser } },
        { new: true }  //return object CUSTOMIZE AS PER OUR REQUIREMENT  1.identify 2.modify
    );
    res.status(200).json({ message: "user modified", payload: latestUser });
});

//Delete user
userApp.delete("/users/:id", async (req, res) => {
    let objID = req.params.id;
    await UserModel.findByIdAndDelete(objID);
    res.status(200).json({ message: "user deleted" });
});

//test route
userApp.get("/test", verifyToken, (req, res) => {   //checks the req type and path
    res.json({ message: "test route" });
});
