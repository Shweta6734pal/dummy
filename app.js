const express=require('express');
const app=express();
const mongoose=require('mongoose');
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const Listing = require("./model/listing");
const path=require("path");

main()
.then(()=>{
    console.log("connected to DB")
})
.catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL)
}
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.send("Hi, this is Shweta Pal")
});
// app.get("/testListing",async(req,res)=>{
//     let sampleListing=new Listing({
//         tittle:"My new villa",
//         description:"By the beach",
//         price:1200,
//         location:"Goa",
//         country:"India",

//     });
//  await sampleListing.save();
//  console.log("sample was saved");
//  res.send("sucessful testing");

// });

 app.get("/listing",async(req,res)=>{
 const allListing= await Listing.find({});
 res.render("index.ejs",{allListing});
 
 });
//new route
 app.get("/views/new",(req,res)=>{
    res.render("views/new.ejs");
 });
 //show route
 app.get("/listing/:id",async (req,res)=>{
    let {id}= req.params;
    const listing =await Listing.findById(id);
    res.render("show.ejs",{listing}); 
 });
 

 

app.listen(8080,()=>{
    console.log("server is listening")
}); 
//changing
//dfeifw;
//sfegjgjo
//dgegmaglm
//ddnje