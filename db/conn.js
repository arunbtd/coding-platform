const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("MONGODB_URI is missing from environment variables");
}

mongoose.connect(uri)
    .then(async () => {
        console.log("Database is connected");
        await require("./seedProblems")();
    })
    .catch((err) => console.log(`Database connection error : ${err}`));
