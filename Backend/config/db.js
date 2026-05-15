import mongoose from "mongoose";

const ConnectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`Mongo Connected -- > ${process.env.MONGO_URL}`);
    } catch (e) {
        console.log(`There is a Error --> ${e}`);
        process.exit(1);
    }
}

export default ConnectDb