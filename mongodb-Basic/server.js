const express =require ("express");
const app =express();
const userModel =require("./Model/user.model")

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");

app.get("/",(req,res)=>{
    res.send("Server Homepage");
});

//CRUD
//create
app.get("/create",async(req,res)=>{
    let createdUser= await userModel.create({
    username : 'test 2',
    name :'test3 user',
    email :'test2@gmail.com',
    });

    res.send(createdUser);
});

     // Read
        // All User
        app.get('/all', async (req,res)=>{
            let allUser = await userModel.find()
            res.send(allUser)
        })

        // Specific User - First Only
        app.get('/read', async (req,res)=>{
            let user = await userModel.findOne({username: "test1"})
            res.send(user)
        })

        // All User Based on Query
        app.get('/user', async (req,res)=>{
            let userData = await userModel.find({username: "test1"})
            res.send(userData)
        })

        // Update
        app.get("/update", async (req, res) => {
            let updatedUser = await userModel.findOneAndUpdate(
                { username: "test1" }, // find query --> what is find
                { username: "Coder", email: "coder@developer.com" }, // update query --> what is change
                { new: true }
            )
            res.send(updatedUser)
        })

       //Delete
       app.get("/delete",async(req,res)=>{
         await userModel.findOneAndDelete({username : "coder"}); //find query 
         res.redirect("/all")
       });


app.listen(3000,()=>{
    console.log("server is running🔎")
})