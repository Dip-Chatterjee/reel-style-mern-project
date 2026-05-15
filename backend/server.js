require('dotenv').config();
const app = require('./src/app');
const connectBD = require("./src/db/db");
connectBD();

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})