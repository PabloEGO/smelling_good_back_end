//se encarga de conectar a la bd
//Configurar conexion para la base de datos en mongodb
var mysql = require("mysql2");

//Establecer los parametros de la conexion
var conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "12345",
    database: "smelling_good"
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