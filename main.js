const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const multer = require("multer"); // use for the send the images form the folder  , in nodejs we can;t pass the images directly.
const upload = multer({dest:'uploads/'});
const {v4:uuidv4} = require("uuid");
const methodOveride = require("method-override");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

app.use('/uploads', express.static('uploads'));
app.use(express.urlencoded({extended:true}));

app.use(methodOveride('_method'));

let posts = [
    {
        id:uuidv4(),
        username:"Aajtak",
        caption:"Today Latest News on live",
        image:"/uploads/Aajtak.png",
        
    }
,
     {
        id:uuidv4(),
        username:"India Today",
        caption:"India Today is Live",
        image:"/uploads/Indiatv.png",
        
    }
    ,
     {
        id:uuidv4(),
        username:"Sandesh",
        caption:"Gujarati News fast Top 10 ",
        image:"/uploads/Sandesh.png",
        
    }
];


app.listen(port,()=>{
          console.log("Listening to port :8080");
});


app.get("/Posts",(req,res)=>{
      res.render("main.ejs",{posts});
});

app.get("/Posts/new",(req,res)=>{
      res.render("new.ejs")
});

app.post("/Posts",upload.single("image"),(req,res)=>{
       let {username,caption} = req.body;
       let image = "/uploads/" + req.file.filename;
       let id = uuidv4();
       posts.push({username,caption,id,image});
       res.redirect("/posts")
});


app.get("/Posts/:id",(req,res)=>{
    let {id} = req.params;
    console.log(id);
    let post = posts.find((p)=> id===p.id);
    console.log(post);
    res.render("show.ejs",{post});
});


app.patch("/Posts/:id",upload.single("image"),(req,res)=>{
    let {id} = req.params;
    let newcaption = req.body.caption;
    let newimage = "/uploads/" + req.file.filename;
    let post = posts.find((p)=> id===p.id);
    post.caption = newcaption;
    post.image = newimage;
    console.log(post);
    res.redirect("/Posts");
});


app.get("/Posts/:id/edit",(req,res)=>{
        let {id} = req.params;
        let post = posts.find((p)=> id===p.id);
        res.render("edit.ejs",{post});
});

app.delete("/Posts/:id",(req,res)=>{
        let {id} = req.params;
        posts = posts.filter((p)=> id !== p.id);
        console.log("Delete Successful");
        res.redirect("/Posts");
});

