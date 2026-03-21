const jwt = require("jsonwebtoken");
require("dotenv").config();
const jwt_secret_key = process.env.JWT_SECRET_KEY;

function generateToken(payload){
    return jwt.sign(payload , jwt_secret_key , {expiresIn : "24h"});
}

function verifyToken(req , resp , next){
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return resp.status(403).json({message : "No Token found"})
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token , jwt_secret_key);
        req.user = decoded;
        next();
    } catch(err){
        return resp.status(401).json({message : "Invalid or ecpired token"})
    }
}

module.exports = {generateToken , verifyToken};