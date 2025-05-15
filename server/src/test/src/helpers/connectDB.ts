import mongoose from "mongoose";

export const connectDB = async () => {
  const db = `mongodb+srv://Colin:Colin@pkpdev.hnxac.mongodb.net/${"testing"}?retryWrites=true&w=majority`;
  await mongoose.connect(db, {
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    family: 4,
    autoIndex: true,
  });
};
