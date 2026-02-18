const express = require("express");
const router = express.Router();
const conexion = require("../conexion");

router.get("/", (req, res) => {
    // const { nombre, email } = req.body; 
    conexion.query(`Select * from genero_perfume`,
        // [nombre, email], // 👈 valores que sustituyen los ?
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Genero de los perfumes", resultado });
        }
    );
});

module.exports = router;