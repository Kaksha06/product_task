import db from "../db.js";

const readData = async (req,res) => {
    try {
        const productId = req.params.productId
        // console.log(productId);
        
        const query1 = `select * from product_details where product_id=?`
        const [result1] = await db.query(query1,[productId])
 
        const query2 = `select * from product_pricing where product_id=?`
        const [result2] = await db.query(query2,[productId])
        res.render("readData",{
            productDetail : result1[0],
            productPrice : result2
        })
    } catch (error) {
        console.log(error);
        res.send(error.message)
    }
}
export default readData