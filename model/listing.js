const mongoose=require('mongoose');
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    tittle:{
      type:  String,
      required:true,
    },
    description:String,
    image:{
        type:String,
        default:"https://plus.unsplash.com/premium_photo-1686218921810-5aa724a04601?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D",

        set:(v)=>v===""?"https://plus.unsplash.com/premium_photo-1686218921810-5aa724a04601?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D":v,

    },
    price:Number,
    location:String,
    country:String,
     
});
const Listing= mongoose.model("Listing",listingSchema);
module.exports=Listing;
