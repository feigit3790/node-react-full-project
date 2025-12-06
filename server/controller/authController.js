const User = require("../models/User")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const login = async (req, res) => {
    const {userName,password} = req.body
    if(!userName||!password){
        return res.status(400).json({massage:"all fields are required!"})
    }
    const foundUser =await User.findOne({userName}).lean()
    if (!foundUser || !foundUser.active) {
        return res.status(401).json({ message: 'Unauthorized' })
        }
    const match=await bcrypt.compare(password,foundUser.password)
    if(!match){
        return res.status(401).json({ message: 'Unauthorized' })
    }
    const userInfo = {_id:foundUser._id,name:foundUser.name,roles:foundUser.roles,userName:foundUser.userName,email:foundUser.email}
    const accessToken=jwt.sign(userInfo,process.env.ACCESS_TOKEN_SECRET)
    res.json({token:accessToken})
 }

const register = async (req, res) => {
    const {userName,password,name,email}=req.body
    if (!userName || !password || !name || !email) {
        return res.status(400).send("userName, password' name and email are required!!")
    }
    const duplicate=await User.findOne({userName:userName}).lean()
    if(duplicate){
        return res.status(409).json({massage:"duplicate userName"})
    }
    const hashPwd=await bcrypt.hash(password,10)
    const userObject = await User.create({ userName, password:hashPwd, name, email })
    const user=await User.create(userObject)
    if(user){
        return res.status(201).json({message:`new user ${user.userName} created`})
    }
    else{
        return res.status(400).json({message:"invalid user receivd"})
    }
 }

module.exports = { login, register }