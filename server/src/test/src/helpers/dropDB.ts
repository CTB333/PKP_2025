import mongoose from "mongoose";

export const dropDB = async () => await mongoose.connection.db.dropDatabase();
