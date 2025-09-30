// genrally people use .use to add middleware
//  middleware is a function that runs before the request handler
//  it can modify the request and response objects
//  it can also end the request-response cycle
//  if it doesn't end the cycle, it must call next() to pass control to the next middleware or request handler
// handle auth middleware for all the requests.
export const adminAuth = (req, res, next) => {
    let token = req.body?.token;  // safe access
    console.log("Token received:", token);

    if (token === 'xyz') {
        next();
    } else {
        res.status(401).send('Unauthorized Request');
    }
};