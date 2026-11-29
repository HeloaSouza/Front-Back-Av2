"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CursoCard from "../../components/CursoCard";

export default function CursosPage() {
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((res) => res.json())
      .then((dados) => setCursos(dados))
      .catch((erro) => console.error("Erro ao buscar cursos:", erro));
  }, []);

  return (
    <main>
      <Link href="/">← Voltar para Home</Link>
      <h1>Cursos</h1>

      {cursos.map((curso) => (
        <CursoCard
          key={curso.id}
          nome={curso.nome}
          duracao={curso.duracao}
        />
      ))}
    </main>
  );
}