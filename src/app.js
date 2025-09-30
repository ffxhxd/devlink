import express from 'express';
import { adminAuth } from './middlewares/auth.js';
import connectDB from './config/database.js';
import { UserModel } from './models/user.js';

// this line creates a new express application/server instance
const app = express();

app.post("/signup", async (req, res) => {
    const userObj = {
        firstName: "Hizaif",
        lastName: "Naseer",
        email: "huzaif@fahad.com",
        password: "2587223485",
        age: 18
    }
    // create a new instance of user model
    try {
        const user = new UserModel(userObj);
        await user.save();
        res.send("user added successfully")
    } catch (err) {
        res.status(500).send("Error creating user: " + err.message);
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