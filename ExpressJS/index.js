// create a express server 

//package.json ===> type =module ==> import
//package.json ===> type = commonjs ===> const ,require 

const express = require ("express");
const path = require("path");

const app = express();

//Middleware ==> MiddleWare was run before route,call before function
//usecase :Authorization , Authentication , Validation , Error Handling 
// user req -----> server 
//(server res) server res -----> user
//with middleware : user req -->middleware(server)
app.use (function(req,res,next){
    console.log("Middleware is Runnig")
})

//create a route
app.get("/",function(req,res){
    res.send("Welcome to Express.js😎")
})

app.get("/profile",function(req,res){
    res.send("Show Profile Page💀")
});
app.get("/login",function(req,res){
    const dirPath =Path2D.resolve();
    const FilePath = (dirPath ,"Pages","login.html");
    res.sendFile(FilePath);
});

//error handling: 
//last listend route .
//always write after all routes beacuse it will catch all the errors that are not handled by the previous routes
app.use (function(req,res){
    res.status(404).send("Page Not Found🚫");
    res.status(500).send("Somthing Went Wrong 🫥");
    
})
app.listen(1911,()=>{
    console.log("✅server is Runnig")
});