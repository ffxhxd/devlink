import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
    },
    lastName: {
        type: String
    },
    email: {
        type: String
    },
    age: {
        type: Number
    },
    password: {
        type: String
    },
    gender: {
        type: String
    }
})

export const UserModel = mongoose.model("User", userSchema);