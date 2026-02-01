import exp from "express";
import {UserModel} from "../models/usermodel.js";

export const userApp=exp.Router();

//POST a new user
userApp.post('/user',async(req,res)=>{
    let newUser=req.body;
    let newUserDoc=new UserModel(newUser);
    await newUserDoc.save();
    res.status(201).json({ message:"user",payload:newUserDoc });
});

//GET all users
userApp.get("/users",async(req,res)=>{
    const userList=await UserModel.find();
    res.status(200).json(userList);
});

//get user by objectID
userApp.get("/users/:id",async(req,res)=>{
    let objID =req.params.id;
    let userObj =await UserModel.findById(objID);
    res.status(200).json({message:"user",payload:userObj});
});

//Update user
userApp.put("/users/:id",async(req,res)=>{
    //get objectID from url params
    let objID=req.params.id;
    //get modifiedUser from req
    let modifiedUser=req.body;
    //makeupdate
    let latestUser=await UserModel.findByIdAndUpdate(
        objID,{ $set: { ...modifiedUser } },{ new: true }  //return object CUSTOMIZE AS PER OUR REQUIREMENT  1.identify 2.modify
    );
    res.status(200).json({message:"user modified", payload:latestUser});
});

//Delete user
userApp.delete("/users/:id",async(req,res)=>{
    let objID=req.params.id;
    await UserModel.findByIdAndDelete(objID);
    res.status(200).json({message:"user deleted"});
});
