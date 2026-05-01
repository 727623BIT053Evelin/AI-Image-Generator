import mongoose from "mongoose";

const connectDB= async()=>{
    //event listener for connection
    mongoose.connection.on('connected',()=>{
        console.log("Connected to MongoDB");
    })
    //conncetion statement to mongodb
   await mongoose.connect(`${process.env.MONGODB_URI}/imagify`)
}
export default connectDB;