import mongoose from 'mongoose';

const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://admin:HuOsZIMhlBAcxHEm@nodedemo.jpamgo1.mongodb.net/devlink"
    )
}

export default connectDB;