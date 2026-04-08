import db from "../db.js";

const deleteData = async (req,res) => {
    try {
        const productId = req.params.productId;

        const query1 = `delete from product_details where product_id = ?`
        const[result] = await db.query(query1,[productId])
        // console.log(result);
        res.redirect("/")
    } catch (error) {
        res.send(error.message)
    }
}
export default deleteData