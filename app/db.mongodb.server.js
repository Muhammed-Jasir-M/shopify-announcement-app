import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env");
}

// Register connection event listeners once
mongoose.connection.on("connected", () => {
  console.log("MongoDB Connected Successfully");
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB Disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB Connection Error:", err);
});

if (process.env.NODE_ENV !== "production") {
  if (!global.mongooseGlobal) {
    global.mongooseGlobal = mongoose.connect(MONGODB_URI).then((m) => m.connection);
  }
}

const dbConnect = async () => {
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  if (process.env.NODE_ENV !== "production") {
    return global.mongooseGlobal;
  }

  const conn = await mongoose.connect(MONGODB_URI);
  return conn.connection;
};

export default dbConnect;
