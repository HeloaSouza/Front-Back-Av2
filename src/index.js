import express from "express";
import alunosRouter from "./routes/alunos.routes.js";
import cursosRouter from "./routes/cursos.routes.js";
import professoresRouter from "./routes/professores.routes.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;
app.listen(PORT, () => {
    console.log("servidor rodando na porta 3001")
});

app.get("/", (req,res) => {
    res.send("Rota principal");         
});

app.use("/alunos", alunosRouter);
app.use("/cursos", cursosRouter);
app.use("/professores", professoresRouter)