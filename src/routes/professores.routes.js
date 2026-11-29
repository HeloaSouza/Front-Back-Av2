import express from "express";
const router = express.Router();

const professores = [];
let professorId = 1;

//GET
router.get("/", (req, res) => { 
    res.status(200).json(professores);
});

//get em rota parametrizada
router.get("/:id", (req,res) => {
    const id = Number(req.params.id);

    if (id <= 0) {
        return res.status(400).json ({
            mensagem:"ID inválido"
        });
    };

    const professor = professores.find ((professores) => {
        return professor.id === id
    });

    if (!curso) {
    return res.status(404).json({
        mensagem:"Curso não encontrado"
        });
    };

    res.status(200).json(curso)
});

// POST
router.post("/", (req,res) => {
    console.log(req.body)
    const professor = {
        id: professorId,
        nome: req.body.nome,
        area: req.body.area
    };
    professorId++;
    professores.push(professor);
    console.log(professor);
    res.status(201).json(professor);
});

export default router;