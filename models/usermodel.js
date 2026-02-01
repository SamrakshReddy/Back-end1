import {Schema,model} from "mongoose";

//create user schema
const userSchema =new Schema({
    username:{
        type: String,
        required:[true],
        minLength:[4,"Min length should be 4"],
        maxLength:[8,"Max length exceeded"]
    },
    password:{
        type:String,
        required:[true,"Password should be required"]
    },
    age:{
        type:Number,
        required:[true,"Age is required"],
        min:[18,"Age should be above 18"],
        max:[25,"Age should be less than 25"]
    }
}, {
    strict:"throw",
    timestamps:true
});

//create user model with that schema
export const UserModel=model("users",userSchema);
