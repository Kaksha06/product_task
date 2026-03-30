import express from "express"
const app = express();
// console.log(app);
// console.log(express());

import productRoutes from "./routes/productRoutes.js"

app.use(express.static("public"));
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));

app.use("/",productRoutes);


app.listen(3000,()=>{
    console.log("express server running at http://localhost:3000/");
})