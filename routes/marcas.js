const express = require("express");
const router = express.Router();
const conexion = require("../conexion");
const multer = require('multer')
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/marcas");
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

router.post("/", upload.single("img_marca"), (req, res) => {

    const { nombre_marca} = req.body;
    const img_marca = `marcas/${req.file.filename}`;

    conexion.query(`Insert into marcas (nombre_marca,
        img_marca)
        values (?,?)`,
        [nombre_marca,img_marca],
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Marca de perfume registrada", resultado });
        }
    );
});

router.get("/", (req, res) => {

  const { page = 1, limit = 6} = req.query; 
  const offset = (page - 1) * limit;


  const countQuery = 'SELECT COUNT(*) AS total FROM marcas';
  const dataQuery = 'SELECT * FROM marcas LIMIT ? OFFSET ?';

   conexion.query(countQuery, (err, countResult) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const totalItems = countResult[0].total;
    const totalPages = Math.ceil(totalItems / limit);

    conexion.query(dataQuery, [parseInt(limit), parseInt(offset)], (err, resultado) => {
      if (err) {
        return res.status(500).json({ error: err.message });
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

router.get("/select",(req, res) => {
    conexion.query("Select id_marca,nombre_marca from marcas",
        (err,resultado) => {
            if(err) return res.status(500).send(err);
            res.json({mensaje: "Marcas de perfumes de Smelling Good", resultado});
        }
    )
})



router.put("/update", (req, res) => {
    // const { nombre, email } = req.body; 
    conexion.query(`Update marcas set nombre_marca = "${req.body.nuevo_nombre}" where id_marca = ${req.body.id_marca_perfume}`,
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Marca de perfume actualizada", resultado });
        }
    );
});

router.delete("/delete/:id_delete", (req, res) => {
    // const { nombre, email } = req.body; 
    conexion.query(`Delete from marcas where id_marca = ${req.params.id_delete}`,
        (error, resultado) => {
            if (error) return res.status(500).send(error);
            res.json({ mensaje: "Marca Eliminada", resultado });
        }
    );
});

module.exports = router;