import db from "../db.js"

const displayData = async (req, res) => {
    try {
        const productId = req.params.productId
        // console.log(productId)
        const query = `
        SELECT p.product_id,
               p.product_name,
               pp.sku,
               pp.color,
               pp.price,
               pp.discount,
               pp.stock,
               pp.size
        FROM product_details p
        LEFT JOIN product_pricing pp
        ON p.product_id = pp.product_id
        `;

        const[result,fields] = await db.query(query,[productId])
        // console.log(result);
        res.render("displayData",{
           data:result,
           fields:fields.map(f => f.name)
        })
    } catch (error) {
        console.error(error);
        res.status(500).send(error.message);
    }
}
export default displayData