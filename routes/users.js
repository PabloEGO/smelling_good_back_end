const express = require("express");
const router = express.Router();
const conexion = require("../conexion");
const bycript = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/login", (req, res) => {
    try {
        const { username, password } = req.body;
        conexion.query(`Select * from usuarios where username = ?`,
            [username],
            async (error, resultado) => {
                if (error) return res.status(500).send(error);

                if (resultado.length == 0) {
                    return res.status(404).json({
                        field: "username",
                        message: "Usuario no existe"
                    })
                    // return res.json((`User ${username} no existe`));
                } else {
                    const hashPassword = resultado[0].user_pass;
                    const nombre = resultado[0].nombre;
                    const loginOK = await bycript.compare(password, hashPassword);
                    if (loginOK) {
                        console.log("Login existoso")
                        const token = jwt.sign(username, "dev_secret_9f4c2a7b1e6d8c3f5a0b");
                        return res.json({
                            message: "Login Exitoso",
                            token,
                            nombre
                        })
                    } else {
                        console.log("valio kk");
                        return res.status(401).json({
                            field: "password",
                            message: "Password incorrecto"
                        })
                        // return res.json(("Password incorrecto"));
                    }
                }
                return res.json({ mensaje: "Genero de los perfumes", resultado });
            }
        );

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            mensaje: "Error inesperado"
        });
    }

});

module.exports = router;