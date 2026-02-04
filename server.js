import exp from "express";
import mongoose from "mongoose";
import { userApp } from "./APIs/userapi.js";
import { productApp } from "./APIs/productapi.js";
import cookieParser from "cookie-parser";

        const app = exp();
        const port = 4000;
//Middleware to parse JSON
app.use(exp.json());
//add cookieParser middleware
app.use(cookieParser())
//Mount user routes
app.use("/user-api",userApp);
//Mount product routes
app.use("/product-api",productApp);



//Root route
app.get("/",(req,res)=>{
    res.send("Server is running. Use /user-api/users to access user API.");
});



//Connect to MongoDB and start server
mongoose.connect("mongodb://127.0.0.1:27017/anuragdb2")
.then(()=>{
    console.log("MongoDB connected successfully");
    app.listen(port,()=>{
        console.log(`HTTP server listening on port ${port}`);
    });
});


//Error handling middleware
app.use((err,req,res,next)=>{
    res.status(500).json({message:"error"});
});
