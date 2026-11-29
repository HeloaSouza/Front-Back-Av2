"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AlunoCard from "../../components/AlunoCard";

export default function AlunosPage() {
  const [alunos, setAlunos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((res) => res.json())
      .then((dados) => setAlunos(dados))
      .catch((erro) => console.error("Erro ao buscar alunos:", erro));
  }, []);

  return (
    <main>
      <Link href="/">← Voltar para Home</Link>
      <h1>Alunos</h1>

      {alunos.map((aluno) => (
        <AlunoCard
          key={aluno.id}
          nome={aluno.nome}
          curso={aluno.curso}
        />
      ))}
    </main>
  );
}