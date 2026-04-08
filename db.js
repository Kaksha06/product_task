import mysql from "mysql2/promise"

const db = mysql.createPool({
    host:"localhost",
    connectionLimit:10,
    password:"Kaksha@06",
    user:"root",
    database:"product_task",
    waitForConnections:true
})

export default db;