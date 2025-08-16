import mongoose from "mongoose";

const connectDB = async () => {

    try{

        mongoose.connection.on("connected", () => {
            console.log("DB connected successfully");
        })
        
        await mongoose.connect(`${process.env.MONGODB_URI}/QuickBlog`);

    }
    catch(e){
        console.log(e.message);
    }

}

export default connectDB;