import express from 'express';
import { adminAuth } from './middlewares/auth.js';
import connectDB from './config/database.js';
import { UserModel } from './models/user.js';

// this line creates a new express application/server instance
const app = express();
app.use(express.json()); // to parse json body

app.post("/signup", async (req, res) => {
    const userObj = req.body;
    try {
        const user = new UserModel(userObj);
        await user.save();
        res.send("user added successfully")
    } catch (err) {
        res.status(500).send("Error creating user: " + err.message);
    }
})

// gget user by email 
app.post("/user", async (req, res) => {
    const emailId = req.body.emailId;
    try {
        const user = await UserModel.findOne({ email: emailId });
        if(!user){
            return res.status(404).send("User not found");
        }else{
            return res.send(user);
        }
    } catch (err) {
        res.status(500).send("Error fetching user: " + err.message);
    }
    // try {
    //     const user = await UserModel.find({ email: emailId });
    //     if (user.length === 0) {
    //         return res.status(404).send("User not found");
    //     } else {
    //         res.send(user);
    //     }
    // } catch (err) {
    //     res.status(400).send("Error fetching user: " + err.message);
    // }
})

app.get("/feed", async (req, res) => {
    try {
        const users = await UserModel.find({});
        res.send(users);
    } catch (err) {
        res.status(500).send("Error fetching feed: " + err.message);
    }
})

connectDB().then(() => {
    console.log("Database Connected");
    app.listen(3000, () => {
        console.log('Server is running on PORT 3000');
    });
}).catch((err) => {
    console.log("Error connecting to database", err);
});