import exp from "express";
import { ProductModel } from "../models/productmodel.js";

export const productApp=exp.Router();

// POST  product
productApp.post('/product',async(req,res)=>{
    let newProduct=req.body;
    let newProductDoc=new ProductModel(newProduct);
    await newProductDoc.save();
    res.status(201).json({message:"product",payload:newProductDoc});
});

//GET  products
productApp.get("/products",async(req,res)=>{
    const productList=await ProductModel.find();
    res.status(200).json(productList);
});

//GET product by ID
productApp.get("/products/:id",async(req, res)=>{
    let objID=req.params.id;
    let productObj=await ProductModel.findById(objID);
    res.status(200).json({message: "product", payload:productObj});
});

//Update product by ID
productApp.put("/products/:id",async(req,res)=>{
    let objID=req.params.id;
    let modifiedProduct=req.body;
    //makeupdate
    let latestProduct=await ProductModel.findByIdAndUpdate(
        objID,{$set:{ ...modifiedProduct}},{new:true}
    );
    //response
    res.status(200).json({message:"product updated",payload:latestProduct});
});

// Delete product by ID
productApp.delete("/products/:id",async(req,res)=>{
    let objID=req.params.id;
    await ProductModel.findByIdAndDelete(objID);
    res.status(200).json({message:"product deleted"});
});

