// if you want to create a node server use http module of node

// http and https modules
// 1. protocols ==> rules ==> how to send data, how to receive
// data, how to handle errors, how to manage connections, etc.
// 2. http ==> Hypertext Transfer Protocol
// 3. https ==> Hypertext Transfer Protocol Secure

// http and https modules are used to create web servers, make HTTP
const http = require("http");

//create a route for homepage only 
//req ==> send by users
//res ==> send by server
const server = http.createServer((req, res) => {
    res.end("Hello World");
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});    

