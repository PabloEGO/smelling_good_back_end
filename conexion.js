//se encarga de conectar a la bd
var mysql = require("mysql2");

//Establecer los parametros de la conexion
require("dotenv").config();

var conexion = mysql.createConnection({
    // host: "localhost",
    // user: "root",
    // password: "12345",
    // database: "smelling_good"

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT


    //RAILWAY
    // host: process.env.MYSQLHOST,
    //   user: process.env.MYSQLUSER,
    //   password: process.env.MYSQLPASSWORD,
    //   database: process.env.MYSQLDATABASE,
    //   port: process.env.MYSQLPORT,

    // host: "shinkansen.proxy.rlwy.net",
    // user: "root",
    // password: "JOHGcgYCnKQkHwLnupapfNjZrqLkkaex",
    // database: "railway",
    // port: 34619,
});

//Desarrollar una funcion para conectarnos con la base y retornar el objeto que contiene la conexion
conexion.connect((err) => {
    if (err) {
        console.error("Error al conectar a MySQL:", err);
        return;
    }
    console.log("Conectado a la base de datos Smelling Good ✅");
});
//el archivo es un modulo  y necesita exportarse para usar en diferentes modulos
//Exportar para otro modulo
module.exports = conexion;