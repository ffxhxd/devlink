const express = require('express');

// this line creates a new express application/server instance
const app = express();

//  request handler
app.use("/test", (req, res) => {
    res.send('Hello World');
})

app.use("/hello", (req, res) => {
    res.send('Hello from /hello endpoint');
})

app.use("/", (req, res) => {
    res.send('Welcome to the Home Page');
})

app.listen(3000, () => {
    console.log('Server is running on PORT 3000');
});