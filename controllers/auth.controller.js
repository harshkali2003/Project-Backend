const Auth = require("../models/auth.schema");
const bcrypt = require("bcrypt");
const {generateToken} = require("../middleware/jwt.middleware");

exports.register = async (req , resp) => {
    try{
        const {name , email , password} = req.body;
        if(!name || !email || !password){
            return resp.status(400).json({message : "All fields are required"})
        }

        const existing = await Auth.findOne({email});
        if(existing){
            return resp.status(403).json({message : "Email already exists"})
        }

        const hashedPassword = await bcrypt.hash(password , 10);
        const data = await Auth.create({
            name,
            email,
            password : hashedPassword,
        })

        const result = data.toObject();
        delete result.password;
        const token = generateToken(result);

        return resp.status(201).json({message : "registered successfully" , result , token});
    } catch(err){
        console.log(err);
        return resp.status(500).json({message : "Internal server error" , err})
    }
}

exports.login = async (req , resp) => {
    try{
        const {email , password} = req.body;
        if(!email || !password){
            return resp.status(400).json({message : "All fields are required"})
        }

        const isUser = await Auth.findOne({email});
        if(!isUser){
            return resp.status(401).json({message : "Invalid email"})
        }

        const isMatch = await bcrypt.compare(password , isUser.password);
        if(!isMatch){
            return resp.status(403).json({message : "Invalid password"})
        }

        const result = isUser.toObject()
        delete result.password;
        const token = generateToken(result);

        return resp.status(200).json({message : "Logged in successfully" , result , token});
    } catch(err){
        console.log(err);
        return resp.status(500).json({message : "Internal server error" , err})
    }
}