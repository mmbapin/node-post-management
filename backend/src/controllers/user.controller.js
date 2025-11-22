import { User } from "../models/user.model.js";

const registerUser = async (req, res, next) => {
    try {
        const {username, email, password} = req.body;

        //basic validation
        const errors = [];
        if (!username) errors.push("Username is required!");
        if (!email) errors.push("Email is required!");
        if (!password) errors.push("Password is required!");

        if (errors.length > 0) {
            return res.status(400).json({ message: errors.join(" ") });
        }

        //check if user exist already
        const existingUser = await User.findOne({
            $or: [
                {email: email.toLowerCase()},
                {username: username.toLowerCase()}
            ]
        })

        if(existingUser){
            return res.status(400).json({
                message: existingUser.email === email 
                    ? "Email already registered!" 
                    : "Username already taken!"
            })
        }

        //create user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        })

        res.status(201).json({
            message: "User registered.",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error!",
            error: error.message
        })
    }
}


const loginUser = async(req, res, next) => {
    try {
        //check is user exist or not
        const {email, password} = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if(!user){
            return res.status(400).json({
                message: "User does not exist!"
            })
        }

        //comparing password
        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(400).json({
                message: "Invalid credentials!"
            })
        }

        res.status(200).json({
            message: "User Logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error."
        })
    }
}

const logoutUser = async(req, res, next) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({
            email
        })

        if(!user){
            return res.status(404).json({
                message: "User not found!"
            })
        }

        res.status(200).json({
            message: "Logout successful."
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error.", error
        })
    }
}
export {registerUser, loginUser, logoutUser};