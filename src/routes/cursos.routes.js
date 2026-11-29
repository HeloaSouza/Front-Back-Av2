import express from "express";
const router = express.Router();

const cursos = [];
let cursoId = 1;

//GET
router.get("/", (req, res) => { 
    res.status(200).json(cursos);
});

//get em rota parametrizada
router.get("/:id", (req,res) => {
    const id = Number(req.params.id);

    if (id <= 0) {
        return res.status(400).json ({
            mensagem:"ID inválido"
        });
    };

    const curso = cursos.find ((curso) => {
        return curso.id === id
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
    const curso = {
        id: cursoId,
        nome: req.body.nome,
        duracao: req.body.duracao
    };
    cursoId++;
    cursos.push(curso);
    console.log(cursos);
    res.status(201).json(curso);
});

export default router;