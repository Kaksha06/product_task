import db from "../db.js";

const insertData = async (req, res) => {
    const {
        prodName,
        prodDesc,
        bname,
        category,
        scategory,
        status,
        sku,
        size,
        color,
        price,
        discount,
        stock } = req.body
    console.log(req.body);
    try {
        //first table data
        const query =
            `insert into product_details( product_name, product_description, brand_name, category, subcategory, status) values (?,?,?,?,?,?)`

        const [result] = await db.query(query, [
            prodName,
            prodDesc,
            bname,
            category,
            scategory,
            status
        ])
        const productId = result.insertId;

        //second table data
        for (let i = 0; i < sku.length; i++) {
            const query2 = `insert into product_pricing(product_id,sku,size,color,price,discount,stock) values(?,?,?,?,?,?,?)`
            await db.query(query2, [productId,
                sku[i],
                size[i],
                color[i],
                price[i],
                discount[i],
                stock[i]
            ])
        }
        res.send("data inserted")
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
}
export default insertData