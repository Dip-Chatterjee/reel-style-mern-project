const mongoose = require('mongoose')

function connectDB() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Mongodb Connected");

        })
        .catch((err) => {
            console.log("Mongodb connection error", err);

        })
}
module.exports = connectDB