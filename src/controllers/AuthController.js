import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import User from '../models/Usermodel.js';
import dotenv from 'dotenv'
dotenv.config()

export async function SignupController (req , res){
     try {
        const {name, email, password } = req.body
        
        if (!email || !password || !name) {
            return res.status(400).json({
                status: false,
                message: "Please fill the required fields"
            })
        }

        bcrypt.hash(password, 12, async function (err, hash) {
            try {
                req.body.password = hash
                const myUser = await User.create(req.body)
                return res.status(200).json({
                    status: true,
                    message: "User created successfully",
                    data: myUser
                })

            } catch (error) {
                return res.status(200).json({
                    status: false,
                    message: error.message,
                })

            }
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message
        })
    }
}

export async function LoginController (req , res){
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: false,
                message: "Please fill the required fields"
            })
        }
        const myUser = await User.findOne({
            email
        }).select("+password")

        if (!myUser) {
            return res.status(400).json({
                status: false,
                message: "Invalid credentials"
            })

        }
        bcrypt.compare(password, myUser.password, function (err, result) {
            try {
                if (result) {
                    const token = jwt.sign({
                        id: myUser._id,
                        email: myUser.email
                    }, process.env.JWT_SECRET_KEY);
                    return res.status(200).json({
                        status: true,
                        message: "User Login successfully",
                        token: token
                    });
                }
                else {
                    return res.status(400).json({
                        status: false,
                        message: "Invalid credentials"
                    })
                }
            } catch (error) {
                res.status(400).json({
                    status: false,
                    message: error.message
                })

            }
        })

    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message
        })

    }
}

export const DeleteController = async (req, res) => {
    try {
        const { email, password } = req.body
        const authheader = req.headers.authorization
        const user = await User.findByIdAndDelete(req.userId)
        
        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "User Deleted successfully "
        })
    } catch (error) {
        return res.status(401).json({
            status: false,
            message: error.message
        })
    }
}

export const UpdateController = async (req, res) => {
   try {
        const { email, password , name } = req.body
        const authheader = req.headers.authorization
        bcrypt.hash(password, 12,async function(err, hash) {
            const user = await User.findByIdAndUpdate(req.userId ,{
                "name" : name,
                "email" : email,
                "password" : hash,   
            })
            if (!user) {
                return res.status(404).json({
                    status: false,
                    message: "User not found"
                })
            }
            return res.status(200).json({
                status: true,
                message: "User Updated successfully "
            })
        });
        
    } catch (error) {
        return res.status(401).json({
            status: false,
            message: error.message
        })
    }
}

export const GetMe =  async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}
