import jwt from 'jsonwebtoken'

export function verifyToken(req, res,next){
    //token verification logic

    //1.Get the token from request (using cookie-parser)
    let singnedToken=req.cookies.token;  // contains { token :" "}
    if(!singnedToken){
        return res.status(401).json({ message:"Please login First"});
    }


    //2.verify token
    let decodedToken=jwt.verify(singnedToken,'abcdef');
    console.log("decoded Token:",decodedToken);
    next();

}