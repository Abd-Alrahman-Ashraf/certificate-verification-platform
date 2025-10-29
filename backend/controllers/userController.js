const User = require('../models/User');

exports.registerUser = async (req,res)=>{
    try{
        const {username,password}=req.body;
        const user = new User({username,password});
        await user.save();
        res.status(201).json({message:'User registered'});
    }catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.loginUser = async(req,res)=>{
    try{
        const {username,password}=req.body;
        const user = await User.findOne({username,password});
        if(user) res.json({message:'Login successful'});
        else res.status(400).json({message:'Invalid credentials'});
    }catch(err){
        res.status(500).json({error:err.message});
    }
};
