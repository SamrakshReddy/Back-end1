import {Schema,model} from "mongoose";

//create user schema
const userSchema=new Schema({
    ProductName:{
        type:String,
        required:[true],
        MinLength:[5, "Minimum length should be 5"],
        MaxLength:[9, "Maximum length should be 9"]
    },
    ProductBrand:{
        type: String,
        required:[true],
        MinLength:[7, "Min length should be 7"],
        Maxlength:[10, "Max length should be 10"]
    }
});

//create product model
export const ProductModel=model("products",userSchema);
