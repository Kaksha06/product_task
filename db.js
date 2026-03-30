import mysql from "mysql2/promise"

const db = mysql.createPool({
    host:"localhost",
    connectionLimit:10,
    password:"",
    user:"root",
    database:"",
    waitForConnections:true
})

export default db;