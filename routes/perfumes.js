const express = require("express");
const router = express.Router();
const conexion = require("../conexion");
const multer = require('multer')
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/perfumes");
    },
    filename: (req, file, cb) => {
        // const uniqueName = Date.now() + path.extname(file.originalname);
        const ext = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, ext)
        // cb(null, uniqueName);

        const safeName = baseName
            .toLowerCase()
            .replace(/\s+/g, "_")
            .replace(/[^a-z0-9_]/g, "");

        const finalName = `${safeName}-${Date.now()}${ext}`;
        cb(null, finalName);
    }
});

const upload = multer({ storage });

//Obtener todos los perfumes 
router.get("/", (req, res) => {

    const { page = 1, limit = 2 } = req.query;
    const search = req.query.search || "";
    const offset = (page - 1) * limit;

    const countQuery = 'SELECT COUNT(*) AS total FROM perfumes';

    conexion.query(countQuery, (err, countResult) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        const totalItems = countResult[0].total;
        const totalPages = Math.ceil(totalItems / limit);

        conexion.query(`Select
         per.id_perfume,
         per.nombre_perfume,
         per.precio_decant_3ml,
         per.precio_decant_5ml,
         per.precio_decant_10ml,
         per.precio_botella,
         per.imagen_url,
         per.id_estatus,
mar.nombre_marca, 
gen.descripcion_genero,
est.descripcion as estatus
from perfumes per
inner join marcas as mar on per.id_marca = mar.id_marca
inner join estatus as est on per.id_estatus = est.id_estatus
inner join genero_perfume as gen on per.id_genero = gen.id_genero
WHERE per.nombre_perfume LIKE ? LIMIT ? OFFSET ?`, [`%${search}%`, parseInt(limit), parseInt(offset)], (error, resultado) => {
            if (error) {
                res.status(500).send(error);
                return;
            }

            res.json({
                totalItems,
                totalPages,
                currentPage: parseInt(page),
                items: resultado
            });
        });
    });
});


router.post("/", upload.single("imagen"), (req, res) => {
    const { nombre_perfume, precio_decant_3ml, precio_decant_5ml, precio_decant_10ml,
        precio_botella,
        id_marca, id_genero, id_estatus } = req.body;
    const imagen_url = `perfumes/${req.file.filename}`;

    conexion.query(`Insert into perfumes (nombre_perfume,
        precio_decant_3ml,
        precio_decant_5ml,
        precio_decant_10ml,
        precio_botella,
        imagen_url,
        id_marca,
        id_genero,
        id_estatus)
        values (?,?,?,?,?,?,?,?,?)`,
        [nombre_perfume, precio_decant_3ml, precio_decant_5ml, precio_decant_10ml, precio_botella, imagen_url, id_marca, id_genero, id_estatus],
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Marca de perfume registrada", resultado });
        }
    );
});

router.put("/suspender/:id_perfume", (req, res) => {
    const { id_perfume } = req.params;

    conexion.query(`Update perfumes set id_estatus = 2 where id_perfume = ?`,
        [id_perfume],
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Perfume suspendido", resultado });
        }
    );
});

router.put("/restaurar/:id_perfume", (req, res) => {
    const { id_perfume } = req.params;

    conexion.query(`Update perfumes set id_estatus = 1 where id_perfume = ?`,
        [id_perfume],
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Perfume restaurado", resultado });
        }
    );
});

//Cambiar precios de los perfumes
router.put("/editar/:id_perfume", (req, res) => {
    const { id_perfume } = req.params;
    const { precio_decant_3ml, precio_decant_5ml, precio_decant_10ml, precio_botella } = req.body;

    conexion.query(`Update perfumes set precio_decant_3ml = ?, precio_decant_5ml = ?, precio_decant_10ml = ?,
         precio_botella = ? where id_perfume = ?`,
        [precio_decant_3ml, precio_decant_5ml, precio_decant_10ml, precio_botella, id_perfume],
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Perfume Actualizado correctamente", resultado });
        }
    );
});

module.exports = router;