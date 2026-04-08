import express from "express";
const router = express.Router();
import insertData from "../controllers/insertData.js";
import readData from "../controllers/readData.js";
import displayData from "../controllers/displayData.js";
import deleteData from "../controllers/deleteData.js";

router.get("/",async(req,res)=>{
    res.render("productForm")
})
router.post("/insert", insertData);
router.get("/view/:productId", readData)
router.get("/display", displayData)
router.get("/delete/:productId", deleteData)
export default router;