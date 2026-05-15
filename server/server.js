const express =require("express");
const app = express();
const cors =require("cors");
require('dotenv').config();

app.use(cors());

const PORT = process.env.PORT;
app.listen(PORT,()=>{
    console.log("server is online on port 5000")
})