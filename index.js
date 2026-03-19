const express = require("express");
const app = express();
const cors = require("cors");   // 👈 importar cors
const marcasRoutes = require("./routes/marcas");
const perfumeRoutes = require("./routes/perfumes");
const generoRoutes = require("./routes/generos");
const bycript = require("bcrypt");

app.use(cors());                // 👈 habilita CORS para cualquier origen

app.use(express.json()); //Formato de archivo

// usar rutas
app.use("/marcas", marcasRoutes);//Obtener el modulo conexion.js
app.use("/perfumes", perfumeRoutes);
app.use("/generos", generoRoutes);

//Conectar
// const conexion = require("./conexion"); // 👈 ahora sí

//Configurar nuestra API para que trabaje para el formato JSON

app.use('/uploads', express.static('uploads'));


// async function generarHash() {
//     const pass = await bycript.hash("jairLP99", 10);
//     console.log("Hash -->" ,pass);
// }


// (async () => {
//     const passwordIngresado = "jairLP99"; // prueba
//     const hash = "$2b$10$VncR/7fXugEXlfUVLsPp2eUVxkRtdPw60lNIAVYoCCAHf5Vd82G.." // pega aquí el hash de tu BD

//     const valido = await bycript.compare(passwordIngresado, hash);

//     console.log(valido ? "Correcto" : "Incorrecto");
// })();



// generarHash();

app.listen(3000, () => {

    console.log("El servidor esta en linea");
})