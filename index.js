const express = require("express");
const app = express();
const cors = require("cors");   // 👈 importar cors
const marcasRoutes = require("./routes/marcas");
const perfumeRoutes = require("./routes/perfumes");
const generoRoutes = require("./routes/generos");

app.use(cors());                // 👈 habilita CORS para cualquier origen

app.use(express.json()); //Formato de archivo

// usar rutas
app.use("/marcas", marcasRoutes);//Obtener el modulo conexion.js
app.use("/perfumes",perfumeRoutes);
app.use("/generos",generoRoutes);

//Conectar
// const conexion = require("./conexion"); // 👈 ahora sí

//Configurar nuestra API para que trabaje para el formato JSON

app.use('/uploads', express.static('uploads'));



// app.get("/estudiantes/:id", (req, res) => {
//     const id = req.params.id;
//     conexion.query(`SELECT * FROM estudiantes where id_estudiante = ${id}`, (error, filas) => {
//         if (error) {
//             res.status(500).send(error);
//             return;
//         }
//         res.json(filas);
//     });
// });

// app.post("/estudiantes/add", (req, res) => {
//     // const { nombre, email } = req.body; 
//     conexion.query(`Insert into estudiantes (nombre,email) values ("${req.body.nombre}", "${req.body.email}")`,
//         // [nombre, email], // 👈 valores que sustituyen los ?
//         (error, resultado) => {
//             if (error) return res.status(500).send(error);
//             res.json({ mensaje: "Cliente insertado", resultado });
//         }
//     );
// });

// app.post("/notas/add", (req, res) => {
//     // const { nombre, email } = req.body; 
//     conexion.query(`Insert into notas (id_estudiante,id_curso,nota,fecha) values (${req.body.id_estudiante}, ${req.body.id_curso} , ${req.body.nota}, "${req.body.fecha}")`,
//         // [nombre, email], // 👈 valores que sustituyen los ?
//         (error, resultado) => {
//             if (error) return res.status(500).send(error);
//             res.json({ mensaje: "Nota insertado", resultado });
//         }
//     );
// });



// app.get("/notas/:codigo", (req, res) => {
//     // const { nmbre, email } = req.body; 
//     conexion.query(`Select * from notas where id_curso = ${req.params.codigo} and nota > 6`,
//        (error, filas) => {
//         if (error) {
//             res.status(500).send(error);
//             return;
//         }
//         res.json(filas);
//     });
// });



app.listen(3000, () => {
    console.log("El servidor esta en linea");
})